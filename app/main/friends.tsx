import { useListFriends } from "@/lib/firends";
import { useState } from "react";
import { View } from "react-native";
import { FAB } from "react-native-paper";

export default function Friends() {
    const friends = useListFriends();
    return (
        <View style={{flex: 1, position: "relative"}}>
            <FabHolder />
        </View>
    )
}

export function FabHolder() {
    const [isOpen, setisOpen] = useState(false)
    return (
        <FAB.Group style={{
            position: "absolute",
            bottom: 0,
            right: 0
        }} icon={"plus"} open={isOpen} onStateChange={(state) => setisOpen(state.open)} actions={[
            {
                icon: "qrcode",
                label: "Share Your QR code",
                onPress: () => console.log("Pressed qrcode")
            },
            {
                icon: "camera",
                label: "Scan a friend's QR code",
                onPress: () => console.log("Pressed add a friend")
            }
        ]} />
    )
}