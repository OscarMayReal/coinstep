import { loggedinUserContext } from "@/app/_layout";
import { supabase } from "@/lib/supabase";
import { useContext, useEffect, useState } from "react";
import { getUserInfo } from "./coins";

export async function listFriends() {
    const data = await supabase.from("friends").select("*, user_a (id,coins,name), user_b (id,coins,name)")
    return data;
}

export async function addFriend(you: string, them: string) {
    const data = await supabase.from("friends").insert({user_a: you, user_b: them, requested_by: you, status: "pending"})
    return data;
}

export function useLeaderboards() {
    const {loggedInUser} = useContext(loggedinUserContext);
    const reload = () => {
        setFriends({loaded: false, data: [] as any[], reload});
    }
    const [friends, setFriends] = useState({loaded: false, data: [] as any[], reload});
    useEffect(() => {
        if (friends.loaded || !loggedInUser) return;
        listFriends().then(async (data) => {
            const userInfo = await getUserInfo(loggedInUser.id);
            const leaderboard = data.data?.filter((friend) => friend.status === "accepted").map((friend: any) => {
                return {
                    name: friend.user_a?.id === loggedInUser.id ? friend.user_b?.name || "" : friend.user_a?.name || "",
                    coins: friend.user_a?.id === loggedInUser.id ? friend.user_b?.coins || 0 : friend.user_a?.coins || 0,
                    id: friend.user_a?.id === loggedInUser.id ? friend.user_b?.id || "" : friend.user_a?.id || ""
                }
            });
            leaderboard?.push({name: userInfo.name || "", coins: userInfo.coins || 0, id: loggedInUser.id});
            leaderboard?.sort((a, b) => b.coins - a.coins);
            setFriends({loaded: true, data: leaderboard || [], reload});
        });
    }, [friends.loaded, loggedInUser]);
    return friends;
}

export function useListFriends() {
    const reload = () => {
        setFriends({loaded: false, data: [] as any[], reload});
    }
    const [friends, setFriends] = useState({loaded: false, data: [] as any[], reload});
    useEffect(() => {
        if (friends.loaded) return;
        listFriends().then((data) => {
            setFriends({loaded: true, data: data.data || [], reload});
        });
    }, [friends.loaded]);
    return friends;
}

export async function acceptFriend(friendId: string) {
    const data = await supabase.from("friends").update({status: "accepted"}).eq("id", friendId)
    return data;
}

export function removeFriend(friendId: string) {
    const data = supabase.from("friends").delete().eq("id", friendId)
    return data;
}
    