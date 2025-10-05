import { loggedinUserContext } from "@/app/_layout";
import { useContext, useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useCurrentStepDay() {
    const {loggedInUser} = useContext(loggedinUserContext);
    const reload = () => {
        setStepDay({loaded: false, reload, stepday: null as any });
    }
    const [stepDay, setStepDay] = useState({loaded: false, reload, stepday: null as any });
    useEffect(() => {
        if (stepDay.loaded) {
            return;
        }
        if (!loggedInUser?.id) {
            return;
        }
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString();
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toISOString();
        supabase.from("Stepdays").select("*").eq("userId", loggedInUser.id).gte("created_at", startOfDay).lt("created_at", endOfDay).order("created_at", {ascending: false}).limit(1).then((response) => {
            if (response.error) {
                console.error("Error fetching stepday:", response.error);
                return;
            }
            const data = response.data;
            if (data?.length > 0) {
                setStepDay({loaded: true, reload, stepday: data?.[0]});
            } else {
                setStepDay({loaded: true, reload, stepday: null});
                supabase.from("Stepdays").insert({userId: loggedInUser.id, created_at: new Date().toISOString()}).then((response) => {
                    if (response.error) {
                        console.error("Error creating stepday:", response.error);
                        return;
                    }
                    setStepDay({loaded: true, reload, stepday: response.data});
                });
            }
        });
    }, [loggedInUser?.id, stepDay.loaded]);
    return stepDay;
}

export function useSetStepDaySteps(stepDaySteps: any) {
    const currentStepDay = useCurrentStepDay();
    useEffect(() => {
        if (stepDaySteps == 0 || !currentStepDay.stepday || currentStepDay.stepday.checkedin) {
            return;
        }
        supabase.from("Stepdays").update({steps: stepDaySteps}).eq("id", currentStepDay.stepday.id).then((response) => {
            if (response.error) {
                console.error("Error updating stepday:", response.error);
                return;
            }
        });
    }, [currentStepDay.stepday, stepDaySteps]);
}

export function setStepDayCheckedIn(stepDayId: any) {
    return new Promise((resolve, reject) => {
        if (!stepDayId) {
            return;
        }
        supabase.from("Stepdays").update({checkedin: true}).eq("id", stepDayId).select("*").then((stepdayResponse: any) => {
            if (stepdayResponse.error) {
                console.error("Error updating stepday:", stepdayResponse.error);
                reject(stepdayResponse.error);
                return;
            }
            console.log(stepdayResponse);
            supabase.from("userInfo").select("*").eq("id", stepdayResponse.data?.[0].userId).then((userInfoResponse: any) => {
                console.log(userInfoResponse);
                let coins = 0;
                if(userInfoResponse.data?.length == 0 || !userInfoResponse.data) {
                    coins = 0;
                } else {
                    coins = userInfoResponse.data?.[0].coins;
                }
                console.log(coins);
                console.log(stepdayResponse.data?.[0].steps);
                supabase.from("userInfo").upsert({id: stepdayResponse.data?.[0].userId, coins: coins + Math.floor(stepdayResponse.data?.[0].steps / 100)}).select("*").then((newUserInfoResponse: any) => {
                    if (newUserInfoResponse.error) {
                        console.error("Error updating userInfo:", newUserInfoResponse.error);
                        reject(newUserInfoResponse.error);
                        return;
                    }
                    resolve(newUserInfoResponse.data?.[0]);
                });
            });
        });
    });
}

export function getStepDayById(stepDayId: any) {
    return new Promise((resolve, reject) => {
        supabase.from("Stepdays").select("*").eq("id", stepDayId).then((response) => {
            if (response.error) {
                console.error("Error fetching stepday:", response.error);
                reject(response.error);
                return;
            }
            resolve(response.data);
        });
    });
}

export function setStepDaySteps(stepDaySteps: any, stepDayId: any) {
    return new Promise((resolve, reject) => {
        if (stepDaySteps == 0 || !stepDayId) {
            return;
        }
        
        supabase.from("Stepdays").update({steps: stepDaySteps}).eq("id", stepDayId).then((response) => {
            if (response.error) {
                console.error("Error updating stepday:", response.error);
                reject(response.error);
                return;
            }
            resolve(response.data);
        });
    });
}
    