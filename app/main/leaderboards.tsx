import { interactTrap } from "@/lib/coins";
import { useLeaderboards } from "@/lib/friends";
import { useContext } from "react";
import { Alert, RefreshControl, ScrollView, View } from "react-native";
import { List, Text } from "react-native-paper";
import { loggedinUserContext } from "../_layout";

export default function Leaderboards() {
    const friends = useLeaderboards();
    const {loggedInUser} = useContext(loggedinUserContext);
    return (
        <View style={{flex: 1, position: "relative"}}>
            <ScrollView refreshControl={<RefreshControl refreshing={!friends.loaded} onRefresh={friends.reload} />}>
                {friends.data.length > 0 && <List.Section title="Leaderboard">
                    {friends.data.map((friend, index) => (
                        <LeaderboardItem friend={friend} index={index} loggedInUser={loggedInUser} leaderboardHook={friends} key={friend.id} />
                    ))}
                </List.Section>}
            </ScrollView>
        </View>
    )
}

export function LeaderboardItem({friend, index, loggedInUser, leaderboardHook}: {friend: any, index: number, loggedInUser: any, leaderboardHook: any}) {
    return (
        <List.Item onPress={() => {
            if (friend.id === loggedInUser?.id) {
                return;
            }
            Alert.alert("Use trap", "Are you sure you want to use a trap on this player?", [
                {
                    text: "Cancel",
                    onPress: () => {
                        
                    }
                },
                {
                    text: "Use trap",
                    onPress: () => {
                        console.log("Using trap");
                        console.log(loggedInUser.id, friend.id);
                        interactTrap(loggedInUser.id, friend.id).then((response: any) => {
                            console.log(response);
                            Alert.alert(response.data?.state || "", response.data?.message || "", [
                                {
                                    text: "OK",
                                    onPress: () => {
                                        leaderboardHook.reload();
                                    }
                                }
                            ]);
                        });
                    }
                }
            ]);
        }} title={friend?.name || ""} key={friend.id} description={(friend.coins || 0) + " coins"} left={props => <Text style={{fontSize: 25, fontWeight: "bold", textAlign: "center", height: 50, lineHeight: 50, width: 50}}>{index + 1}</Text>} />
    )
}