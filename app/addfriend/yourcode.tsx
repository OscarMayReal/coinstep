import { loggedinUserContext } from "@/app/_layout";
import { Stack, useRouter } from "expo-router";
import { useContext } from "react";
import { View } from "react-native";
import { Appbar, Avatar, Card, useTheme } from "react-native-paper";
import QRCode from "react-native-qrcode-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function YourCode() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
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
                                <Appbar.Content subtitle={"Add a friend"} title={"Your QR code"} />
                            </Appbar.Header>
                        </>
                    )
                }
            }}/>
            <YourProfileCard />
            <QRCodeCard />
        </View>
    )
}

export function YourProfileCard() {
    const {loggedInUser} = useContext(loggedinUserContext);
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={loggedInUser?.user_metadata.full_name || ""} subtitle={loggedInUser?.user_metadata.email || ""} left={props => <Avatar.Icon {...props} icon="account" />}/>
        </Card>
    )
}

export function QRCodeCard() {
    const {loggedInUser} = useContext(loggedinUserContext);
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title="QR Code" left={props => <Avatar.Icon {...props} icon="qrcode" />}/>
            <Card.Content>
                <View style={{alignItems: "center", justifyContent: "center"}}>
                    <QRCode value={loggedInUser?.id || ""} size={200} />
                </View>
            </Card.Content>
        </Card>
    )
}