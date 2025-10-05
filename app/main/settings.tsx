import { supabase } from "@/lib/supabase";
import * as Expo from 'expo';
import { useRouter } from "expo-router";
import { useContext } from "react";
import { ScrollView, View } from "react-native";
import { Avatar, Button, Card } from "react-native-paper";
import { loggedinUserContext } from "../_layout";

export default function About() {
    return (
        <View style={{flex: 1}}>
            <ScrollView style={{flex: 1}}>
                <UserCard />
                {/* <List.Section title="More">
                    <List.Item title="Replay Intro" description="Replay the intro tutorial" left={props => <List.Icon {...props} icon="play" />} onPress={() => router.push("/tutorial")} />
                </List.Section> */}
            </ScrollView>
        </View>
    )
}

export function UserCard() {
    const {loggedInUser,setLoggedInUser} = useContext(loggedinUserContext);
    const router = useRouter();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={loggedInUser?.user_metadata.full_name} subtitle={loggedInUser?.email} left={props => <Avatar.Icon icon="account" {...props} />} />
            <Card.Content>
                <Button icon="logout" onPress={() => {
                    supabase.auth.signOut().then(() => {
                        setLoggedInUser(null);
                        Expo.reloadAppAsync();
                    });
                }} mode="contained" >Sign out</Button>
            </Card.Content>
        </Card>
    )
}
    