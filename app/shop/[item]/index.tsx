import { purchaseShield, purchaseTrap, useUserinfo } from "@/lib/coins";
import { items } from "@/lib/items";
import { Stack } from "expo-router";
import { useLocalSearchParams, useRouter } from "expo-router/build/hooks";
import { Alert, ScrollView, View } from "react-native";
import { Appbar, Avatar, Button, Card, Text, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ShopItem() {
    const params = useLocalSearchParams();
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
                                <Appbar.Content title={items[params.item as keyof typeof items].name} />
                            </Appbar.Header>
                        </>
                    )
                }
            }}/>
            <ScrollView style={{flex: 1}}>
                <ShopCard />
                {params.item == "shield" ? <CurrentShieldCard /> : params.item == "trap" ? <CurrentTrapCard /> : null}
                <PriceCard />
                <ExtendedDescriptionCard />
            </ScrollView>
        </View>
    )
}

function ShopCard() {
    const params = useLocalSearchParams();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Cover source={items[params.item as keyof typeof items].coverImage} />
            <Card.Title title={items[params.item as keyof typeof items].name} subtitle={items[params.item as keyof typeof items].description} left={props => <Avatar.Icon {...props} icon={items[params.item as keyof typeof items].icon} />}/>
        </Card>
    )
}

function PriceCard() {
    const coins = useUserinfo();
    const params = useLocalSearchParams();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={"Cost: " + items[params.item as keyof typeof items].price + " coins"} subtitle={"You have " + coins.data?.coins + " coins"} left={props => <Avatar.Icon {...props} icon="cash" />}/>
            <Card.Content>
                <Button icon="cash" mode="contained" onPress={() => {
                    if (coins.data?.coins < items[params.item as keyof typeof items].price) {
                        Alert.alert("Not enough coins", "You don't have enough coins to purchase this item", [
                            {
                                text: "Cancel",
                                onPress: () => console.log("Cancel Pressed"),
                                style: "cancel",
                            },
                        ]);
                        return;
                    }
                    if (params.item == "shield") {
                        Alert.alert("Purchase", "Are you sure you want to purchase this item? your balance after purchase will be " + (coins.data?.coins - items[params.item as keyof typeof items].price), [
                            {
                                text: "Cancel",
                                onPress: () => console.log("Cancel Pressed"),
                                style: "cancel",
                            },
                            {
                                text: "Purchase",
                                onPress: () => {
                                    console.log("Purchase");
                                    purchaseShield(coins.data?.id, items[params.item as keyof typeof items].price).then(() => {
                                        coins.reload();
                                    });
                                }
                            },
                        ]);
                        return;
                    } else if (params.item == "trap") {
                        Alert.alert("Purchase", "Are you sure you want to purchase this item? your balance after purchase will be " + (coins.data?.coins - items[params.item as keyof typeof items].price), [
                            {
                                text: "Cancel",
                                onPress: () => console.log("Cancel Pressed"),
                                style: "cancel",
                            },
                            {
                                text: "Purchase",
                                onPress: () => {
                                    console.log("Purchase");
                                    purchaseTrap(coins.data?.id, items[params.item as keyof typeof items].price).then(() => {
                                        coins.reload();
                                    });
                                }
                            },
                        ]);
                        return;
                    }
                }}>Purchase</Button>
            </Card.Content>
        </Card>
    )
}

function ExtendedDescriptionCard() {
    const params = useLocalSearchParams();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={"Description"} left={props => <Avatar.Icon {...props} icon="text" />}/>
            <Card.Content>
                <Text>{items[params.item as keyof typeof items].extendedDescription}</Text>
            </Card.Content>
        </Card>
    )
}

function CurrentShieldCard() {
    const coins = useUserinfo();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={"Current Shields"} subtitle={"You have " + (coins.data?.numbershields || 0) + " shields"} left={props => <Avatar.Icon {...props} icon="shield" />}/>
        </Card>
    )
}

function CurrentTrapCard() {
    const coins = useUserinfo();
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title={"Current Traps"} subtitle={"You have " + (coins.data?.numbertraps || 0) + " traps"} left={props => <Avatar.Icon {...props} icon="alert" />}/>
        </Card>
    )
}