import { loggedinUserContext } from '@/app/_layout';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useDrawerStatus } from '@react-navigation/drawer';
import { getHeaderTitle } from '@react-navigation/elements';
import { Drawer } from 'expo-router/drawer';
import { useContext } from 'react';
import { StatusBar, View } from 'react-native';
import { Appbar, Avatar, Divider, Drawer as MdDrawer, Text, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MainLayout() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    return (
        <Drawer drawerContent={({navigation, state, descriptors}) => {
            return (
                <>
                    <View style={{height: safeAreaInsets.top, backgroundColor: "rgba(0, 0, 0, 0.1)"}} />
                    <DrawerHeader />
                    {/* {state.routes.map((route, index) => {
                        const {options} = descriptors[route.key]
                        const label = options.title !== undefined ? options.title : route.name
                        return (
                            <MdDrawer.Item
                                key={route.key}
                                label={label}
                                active={state.index === index}
                                icon={options.drawerIcon}
                                onPress={() => navigation.navigate(route.name)}
                            />
                        )
                    })} */}
                    <MdDrawer.Section title="You">
                        <MdDrawer.Item label="Steps" icon="shoe-sneaker" onPress={() => navigation.navigate("steps")} active={state.index === 0} />
                        <MdDrawer.Item label="Shop" icon="store" onPress={() => navigation.navigate("shop")} active={state.index === 1} />
                    </MdDrawer.Section>
                    <MdDrawer.Section title="Social">
                        <MdDrawer.Item label="Friends" icon="account-group" onPress={() => navigation.navigate("friends")} active={state.index === 2} />
                        <MdDrawer.Item label="Leaderboards" icon="text" onPress={() => navigation.navigate("leaderboards")} active={state.index === 3} />
                    </MdDrawer.Section>
                    <MdDrawer.Section title="App">
                        <MdDrawer.Item label="About" icon="information-outline" onPress={() => navigation.navigate("about")} active={state.index === 4} />
                        <MdDrawer.Item label="Settings" icon="cog" onPress={() => navigation.navigate("settings")} active={state.index === 5} />
                    </MdDrawer.Section>
                </>
            )
        }} screenOptions={{
            header: ({route, navigation, options}) => {
                const title = getHeaderTitle(options, route.name)
                return (
                    <>
                        <StatusBarWrapper />
                        <View style={{height: safeAreaInsets.top, backgroundColor: theme.colors.primary}}>
                            <View style={{height: safeAreaInsets.top, backgroundColor: "rgba(0, 0, 0, 0.2)"}} />
                        </View>
                        <Appbar.Header statusBarHeight={0} style={{height: 65}}>
                            <Appbar.Action icon="menu" onPress={() => navigation.openDrawer()} />
                            <Appbar.Content title={title} />
                        </Appbar.Header>
                    </>
                )
            },
            drawerStyle: {
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
            }
        }} >
            <Drawer.Screen name="steps" options={{title: "Steps", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="shoe-sneaker" size={size} color={color} />}} />
            <Drawer.Screen name="shop" options={{title: "Shop", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="store" size={size} color={color} />}} />
            <Drawer.Screen name="friends" options={{title: "Friends", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="account-group" size={size} color={color} />}} />
            <Drawer.Screen name="leaderboards" options={{title: "Leaderboards", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="text" size={size} color={color} />}} />
            <Drawer.Screen name="about" options={{title: "About", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="info" size={size} color={color} />}} />
            <Drawer.Screen name="settings" options={{title: "Settings", drawerIcon: ({focused, color, size}) => <MaterialDesignIcons name="cog" size={size} color={color} />}} />
        </Drawer>
    )
}

export function StatusBarWrapper() {
    const drawerOpen = useDrawerStatus();
    return (
        <StatusBar barStyle={drawerOpen === "open" ? "dark-content" : "light-content"} />
    )
}

function DrawerHeader() {
    const {loggedInUser} = useContext(loggedinUserContext);
    return (
        <>
            <View style={{padding: 20}}>
                <Avatar.Icon icon="account" size={50} />
                <Text style={{fontSize: 25, fontWeight: "medium", marginTop: 20}}>{loggedInUser?.user_metadata.full_name}</Text>
                <Text style={{fontSize: 18, marginTop: 0, color: "gray"}}>{loggedInUser?.email}</Text>
            </View>
            <Divider style={{marginBottom: 10}} />
        </>
    )
}