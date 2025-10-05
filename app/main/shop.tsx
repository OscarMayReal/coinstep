import { useUserinfo } from "@/lib/coins";
import { useRouter } from "expo-router";
import Drawer from "expo-router/drawer";
import { ScrollView, View } from "react-native";
import { Appbar, List, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBarWrapper } from "./_layout";

export default function Shop() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
    const {data: userinfo} = useUserinfo();
    return (
        <View>
            <Drawer.Screen options={{title: "Shop", header: ({route, navigation, options}) => {
                return (
                    <>
                        <StatusBarWrapper />
                        <View style={{height: safeAreaInsets.top, backgroundColor: theme.colors.primary}}>
                            <View style={{height: safeAreaInsets.top, backgroundColor: "rgba(0, 0, 0, 0.2)"}} />
                        </View>
                        <Appbar.Header statusBarHeight={0} style={{height: 65}}>
                            <Appbar.Action icon="menu" onPress={() => navigation.openDrawer()} />
                            <Appbar.Content title={"Shop"} subtitle={(userinfo?.coins || 0) + " coins"} />
                        </Appbar.Header>
                    </>
                )
            }}} />
            <ScrollView>
                <List.Section title="Traps">
                    <List.Item title="Trap" description="Place a trap to steal other players coins" left={props => <List.Icon {...props} style={{marginLeft: 10}} icon="alert" />} onPress={() => router.push("/shop/trap")} />
                    <List.Item title="Shield" description="Protect yourself from other players traps" left={props => <List.Icon {...props} style={{marginLeft: 10}} icon="shield" />} onPress={() => router.push("/shop/shield")} />
                </List.Section>
            </ScrollView>
        </View>
    )
}