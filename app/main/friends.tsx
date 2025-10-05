import { acceptFriend, removeFriend, useListFriends } from "@/lib/friends";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Alert, RefreshControl, ScrollView, View } from "react-native";
import { Avatar, Button, Card, FAB, List } from "react-native-paper";
import { loggedinUserContext } from "../_layout";

export default function Friends() {
    const friends = useListFriends();
    const {loggedInUser} = useContext(loggedinUserContext);
    return (
        <View style={{flex: 1, position: "relative"}}>
            <ScrollView refreshControl={<RefreshControl refreshing={!friends.loaded} onRefresh={friends.reload} />}>
                {friends.data.filter((friend) => friend.status === "pending" && friend.requested_by !== loggedInUser.id).length > 0 && <List.Section title="Incoming">
                    {friends.data.filter((friend) => friend.status === "pending" && friend.requested_by !== loggedInUser.id).map((friend) => (
                        <FriendIncomingItem friend={friend} userId={loggedInUser.id} key={friend.id} friendsHook={friends} />
                    ))}
                </List.Section>}
                {friends.data.filter((friend) => friend.status === "pending" && friend.requested_by === loggedInUser.id).length > 0 && <List.Section title="Pending">
                    {friends.data.filter((friend) => friend.status === "pending" && friend.requested_by === loggedInUser.id).map((friend) => (
                        <FriendItem friend={friend} userId={loggedInUser.id} key={friend.id} friendsHook={friends} />
                    ))}
                </List.Section>}
                {friends.data.filter((friend) => friend.status === "accepted").length > 0 && <List.Section title="Friends">
                    {friends.data.filter((friend) => friend.status === "accepted").map((friend) => (
                        <FriendItem friend={friend} userId={loggedInUser.id} key={friend.id} friendsHook={friends} />
                    ))}
                </List.Section>}
            </ScrollView>
            <FabHolder />
        </View>
    )
}

export function FriendIncomingItem({friend, userId, friendsHook}: {friend: any, userId: string, friendsHook: any}) {
    return (
       <Card style={{marginHorizontal: 15}}>
            <Card.Title title={friend?.user_a?.id === userId ? friend?.user_b?.name || "" : friend?.user_a?.name || ""} subtitle={"Incoming request"} left={(props) => <Avatar.Icon {...props} icon="send" />} />
            <Card.Actions>
                <Button onPress={() => {acceptFriend(friend.id).then(() => friendsHook.reload())}}>Accept</Button>
                <Button onPress={() => {removeFriend(friend.id).then(() => friendsHook.reload())}}>Decline</Button>
            </Card.Actions>
       </Card>
    )
}

export function FriendItem({friend, userId, friendsHook}: {friend: any, userId: string, friendsHook: any}) {
    return (
        <List.Item onPress={() => {
            Alert.alert("Remove Friend", (friend.status === "pending" ? "Do you want to cancel this request?" : "Do you want to remove this friend?"), [
                {
                    text: "Cancel",
                    onPress: () => console.log("Cancel Pressed"),
                    style: "cancel",
                },
                {
                    text: "Remove",
                    onPress: () => removeFriend(friend.id).then(() => friendsHook.reload()),
                },
            ])
        }} title={friend?.user_a?.id === userId ? friend?.user_b?.name || "" : friend?.user_a?.name || ""} key={friend.id} description={friend.status} left={props => <List.Icon {...props} icon="account" />} />
    )
}

export function FabHolder() {
    const [isOpen, setisOpen] = useState(false)
    const router = useRouter();
    return (
        <FAB.Group style={{
            position: "absolute",
            bottom: 0,
            right: 0
        }} icon={"plus"} open={isOpen} onStateChange={(state) => setisOpen(state.open)} actions={[
            {
                icon: "qrcode",
                label: "Share Your QR code",
                onPress: () => router.push("/addfriend/yourcode")
            },
            {
                icon: "camera",
                label: "Scan a friend's QR code",
                onPress: () => router.push("/addfriend/scancode")
            }
        ]} />
    )
}