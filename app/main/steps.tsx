import { useUserinfo } from "@/lib/coins";
import { useLeaderboards } from "@/lib/friends";
import { setStepDayCheckedIn, setStepDaySteps, useCurrentStepDay } from "@/lib/stepdays";
import { useSteps } from "@/lib/steps";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { Avatar, Button, Card, List, Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Steps() {
    const insets = useSafeAreaInsets();
    return (
        <ScrollView>
            <StepCard />
            <CoinsCard />
            <FriendsCard />
            <View style={{height: 20}} />
            <View style={{height: insets.bottom}} />
        </ScrollView>
    )
}

function StepCard() {
    const [hasSynced, setHasSynced] = useState(false);
    const steps = useSteps();
    const stepDay = useCurrentStepDay();
    useEffect(() => {
        if (stepDay.stepday && steps.steps && !hasSynced && stepDay.stepday.steps !== steps.steps) {
            setStepDaySteps(steps.steps, stepDay.stepday.id).then(() => {stepDay.reload(); setHasSynced(true);})
        }
    }, [stepDay.stepday, steps.steps]);
    return (
        <Card style={{marginBottom: 0, margin: 15}}>
            <Card.Cover source={require("@/assets/illustrations/steps.png")} />
            <Card.Title title="Steps" subtitle={new Date().toLocaleDateString()} left={props => <Avatar.Icon icon="shoe-sneaker" {...props} />} />
            <Card.Content>
                <View style={{alignItems: "flex-end", flexDirection: "row"}}>
                    <Text style={{fontSize: 50}}>{stepDay.stepday?.steps || 0}</Text>   
                    <Text style={{fontSize: 20, marginLeft: 10, marginBottom: 5, color: "gray"}}>steps</Text>
                </View>
                {stepDay.stepday?.checkedin && <List.Item title="Checked In" description={"You have already checked in today, no additional steps will be counted"} left={props => <List.Icon icon="check" {...props} />} />}
            </Card.Content>
            <Card.Actions>
                {!stepDay.stepday?.checkedin && stepDay.stepday?.id && <Button icon="check" onPress={() => {
                    Alert.alert("Check in", "Are you sure you want to check in? Additional steps after this will not be counted", [
                        {
                            text: "Cancel",
                            onPress: () => console.log("Cancel Pressed"),
                            style: "cancel",
                        },
                        {
                            text: "Check in",
                            onPress: () => setStepDayCheckedIn(stepDay.stepday.id).then(() => {stepDay.reload()})
                        },
                    ])
                }}>Check in</Button>}
            </Card.Actions>
        </Card>
    )
}

function CoinsCard() {
    const router = useRouter();
    const coins = useUserinfo();
    return (
        <Card style={{marginBottom: 0, margin: 15}}>
            <Card.Cover source={require("@/assets/illustrations/coins.png")} />
            <Card.Title title="Coins" subtitle={"Use coins to unlock new features"} left={props => <Avatar.Icon icon="cash" {...props} />} />
            <Card.Content>
                <View style={{alignItems: "flex-end", flexDirection: "row"}}>
                    <Text style={{fontSize: 50}}>{coins.data?.coins}</Text>   
                    <Text style={{fontSize: 20, marginLeft: 10, marginBottom: 5, color: "gray"}}>coins</Text>
                </View>
            </Card.Content>
            <Card.Actions>
                <Button icon="store" onPress={() => {router.push("/main/shop")}}>Go to shop</Button>
            </Card.Actions>
        </Card>
    )
}

function FriendsCard() {
    const router = useRouter();
    const leaderboards = useLeaderboards();
    const loggedInUser = useUserinfo();
    return (
        <Card style={{marginBottom: 0, margin: 15}}>
            <Card.Cover source={require("@/assets/illustrations/city.png")} />
            <Card.Title title="Friends" subtitle={"Invite your friends to join"} left={props => <Avatar.Icon icon="account-group" {...props} />} />
            <Card.Content>
                <View style={{alignItems: "flex-end", flexDirection: "row"}}>
                    <Text style={{fontSize: 50}}>#{
                        leaderboards.data?.indexOf(leaderboards.data?.find((friend) => friend.id === loggedInUser.data?.id)) + 1    
                    }</Text>   
                    <Text style={{fontSize: 20, marginLeft: 10, marginBottom: 5, color: "gray"}}>of your friends</Text>
                </View>
            </Card.Content>
            <Card.Actions>
                <Button icon="account-group" onPress={() => {router.push("/main/friends")}}>friends</Button>
                <Button icon="text" onPress={() => {router.push("/main/leaderboards")}}>leaderboard</Button>
            </Card.Actions>
        </Card>
    )
}
    