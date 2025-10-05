import { useContext, useEffect, useState } from "react";
import { loggedinUserContext } from "../app/_layout";
import { supabase } from "./supabase";

export function useUserinfo() {
    const {loggedInUser} = useContext(loggedinUserContext);
    const reload = () => {
        setUserInfo({reload: () => {}, data: {coins: 0, numbershields: 0, id: loggedInUser.id}, loaded: false});
    }
    const [userinfo, setUserInfo] = useState({reload: () => {}, data: {coins: 0, numbershields: 0, id: loggedInUser.id}, loaded: false});
    useEffect(() => {
        if (userinfo.loaded) {
            return;
        }
        if (!loggedInUser?.id) {
            return;
        }
        supabase.from("userInfo").select("*").eq("id", loggedInUser.id).then((response: any) => {
            if (response.error) {
                console.error("Error fetching userinfo:", response.error);
                return;
            }
            const data = response.data;
            if (data?.length > 0) {
                setUserInfo({loaded: true, reload, data: data?.[0]});
            } else {
                setUserInfo({loaded: true, reload, data: {coins: 0, numbershields: 0, id: loggedInUser.id}});
            }
        });
    }, [loggedInUser?.id, userinfo.loaded]);
    return userinfo;
}

export function getUserInfo(loggedInUserId: string) {
    return new Promise((resolve, reject) => {
        supabase.from("userInfo").select("*").eq("id", loggedInUserId).then((response: any) => {
            if (response.error) {
                console.error("Error fetching userinfo:", response.error);
                reject(response.error);
                return;
            }
            const data = response.data;
            if (data?.length > 0) {
                resolve(data?.[0]);
            } else {
                resolve({coins: 0, shields: 0, id: loggedInUserId});
            }
        });
    });
}

export function purchaseShield(loggedInUserId: string, price: number) {
    return new Promise((resolve, reject) => {
        getUserInfo(loggedInUserId).then((userInfo: any) => {
            if (userInfo.coins < price) {
                reject("Not enough coins");
                return;
            }
            supabase.from("userInfo").update({coins: userInfo.coins - price, numbershields: userInfo.numbershields + 1}).eq("id", loggedInUserId).then((response: any) => {
                if (response.error) {
                    console.error("Error updating userinfo:", response.error);
                    reject(response.error);
                    return;
                }
                resolve(response.data);
            });
        });
    });
}

export function purchaseTrap(loggedInUserId: string, price: number) {
    return new Promise((resolve, reject) => {
        getUserInfo(loggedInUserId).then((userInfo: any) => {
            if (userInfo.coins < price) {
                reject("Not enough coins");
                return;
            }
            supabase.from("userInfo").update({coins: userInfo.coins - price, numbertraps: userInfo.numbertraps + 1}).eq("id", loggedInUserId).then((response: any) => {
                if (response.error) {
                    console.error("Error updating userinfo:", response.error);
                    reject(response.error);
                    return;
                }
                resolve(response.data);
            });
        });
    });
}