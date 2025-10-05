import { useContext, useEffect, useState } from "react";
import { loggedinUserContext } from "../app/_layout";
import { supabase } from "./supabase";

export function useUserinfo() {
    const {loggedInUser} = useContext(loggedinUserContext);
    const reload = () => {
        setUserInfo({reload: () => {}, data: {coins: 0, numbershields: 0, numbertraps: 0, name: "", id: loggedInUser.id}, loaded: false});
    }
    const [userinfo, setUserInfo] = useState({reload: () => {}, data: {coins: 0, numbershields: 0, numbertraps: 0, name: "", id: loggedInUser.id}, loaded: false});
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
                supabase.from("userInfo").insert({id: loggedInUser.id, name: loggedInUser.user_metadata.full_name, coins: 0, numbershields: 0, numbertraps: 0}).select("*").then((response: any) => {
                    if (response.error) {
                        console.error("Error creating userinfo:", response.error);
                        return;
                    }
                    setUserInfo({loaded: true, reload, data: response.data?.[0]});
                });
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
                resolve({coins: 0, numbershields: 0, numbertraps: 0, name: "", id: loggedInUserId});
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

export async function interactTrap(userId: string, targetUserId: string) {
    // get session
    const sessionRes = await supabase.auth.getSession();
    const token = sessionRes?.data?.session?.access_token;
    const refreshToken = sessionRes?.data?.session?.refresh_token;
    if (!token) {
      return { error: 'no_session', message: 'User is not signed in.' };
    }
  
    // confirm local user info
    const userInfo = await getUserInfo(userId);
    if (userInfo.data?.numbertraps === 0) {
      return { data: { state: 'no_traps', message: 'You have no traps to use.' } };
    }
  
    // invoke function with stringified body and explicit headers
    console.log("Using trap on ", targetUserId);
    
    const res = await supabase.functions.invoke('trap-interaction', {
      method: 'POST',
      headers: {
        'authorization': `Bearer ${token} ${refreshToken}`,
      },
      body: { target_user_id: targetUserId },
    });
  
    // log for debugging
    console.log('edge function status', res.status);
    return res
  }