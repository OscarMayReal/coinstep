import { loggedinUserContext } from "@/app/_layout";
import { addFriend } from "@/lib/friends";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useContext } from "react";
import { View } from "react-native";
import { Appbar, Avatar, Button, Card, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddFriend() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
    const params = useLocalSearchParams();
    return (
        <View style={{flex: 1}}>
            <Stack.Screen options={{
                headerShown: true,
                header: () => {
                    return (
                        <>
                            <View style={{height: safeAreaInsets.top, backgroundColor: theme.colors.primary}}>
                                <View style={{height: safeAreaInsets.top, backgroundColor: "rgba(0, 0, 0, 0.2)"}} />
                            </View>
                            <Appbar.Header statusBarHeight={0} style={{height: 65}}>
                                <Appbar.BackAction onPress={() => router.back()} />
                                <Appbar.Content subtitle={"Add a friend"} title={"Profile"} />
                            </Appbar.Header>
                        </>
                    )
                }
            }}/>
            <FriendRequestCard />
        </View>
    )
}

export function FriendRequestCard() {
    const {loggedInUser} = useContext(loggedinUserContext);
    const params = useLocalSearchParams();
    const router = useRouter();
    return (
        <Card style={{margin: 15}}>
            <Card.Title title="Friend Request" subtitle="Send a friend request" left={props => <Avatar.Icon {...props} icon="account" />}/>
            <Card.Content>
                <Button onPress={() => {
                    addFriend(loggedInUser.id, params.id as string).then(() => {
                        router.replace("/main/friends");
                    });
                }} mode="contained" icon="send">Send Request</Button>
            </Card.Content>
        </Card>
    )
}