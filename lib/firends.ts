import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export async function listFriends() {
    const data = await supabase.from("friends").select("*")
    return data;
}

export async function addFriend(you: string, them: string) {
    const data = await supabase.from("friends").insert({user_a: you, user_b: them, requested_by: you, status: "accepted"})
    return data;
}

export function useListFriends() {
    const [friends, setFriends] = useState({loaded: false, data: [] as any[]});
    useEffect(() => {
        listFriends().then((data) => {
            setFriends({loaded: true, data: data.data || []});
        });
    }, []);
    return friends;
}