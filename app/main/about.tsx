import { Linking, ScrollView, View } from "react-native";
import { Avatar, Button, Card, List } from "react-native-paper";

export default function About() {
    return (
        <View style={{flex: 1}}>
            <ScrollView style={{flex: 1}}>
                <InfocardHeader />
                <TechnologiesCard />
                <OpenSourceCard />
            </ScrollView>
        </View>
    )
}

export function InfocardHeader() {
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title="About CoinStep" subtitle="Version 1.0.0" left={props => <Avatar.Image source={require("@/assets/illustrations/coin.png")} {...props} style={{backgroundColor: "#fff"}} />} />
        </Card>
    )
}

export function TechnologiesCard() {
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title="Technologies" subtitle="The technologies used to build CoinStep" left={props => <Avatar.Icon icon="code-brackets" {...props} />} />
            <Card.Content>
                <List.Item title="React Native" description="The framework used to build CoinStep" left={props => <List.Icon {...props} icon="phone" />} />
                <List.Item title="React Native Paper" description="The UI library used to build most of the UI" left={props => <List.Icon {...props} icon="brush" />} />
                <List.Item title="Expo" description="The React Native framework used to build CoinStep" left={props => <List.Icon {...props} icon="hammer" />} />
                <List.Item title="Supabase" description="The database used to store user data" left={props => <List.Icon {...props} icon="cloud" />} />
            </Card.Content>
        </Card>
    )
}

export function OpenSourceCard() {
    return (
        <Card style={{margin: 15, marginBottom: 0}}>
            <Card.Title title="Open Source" subtitle="CoinStep is open source" left={props => <Avatar.Icon icon="github" {...props} />} />
            <Card.Content>
                <Button icon="open-in-new" onPress={() => {Linking.openURL("https://github.com/oscarmayreal/coinstep")}} mode="contained" >GitHub</Button>
            </Card.Content>
        </Card>
    )
}
    