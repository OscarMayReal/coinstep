import { CameraView, useCameraPermissions } from 'expo-camera';
import { Stack, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Vibration, View } from "react-native";
import { Appbar, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ScanCode() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [hasScanned, setHasScanned] = useState(false);
    useEffect(() => {
        if (!permission?.granted) {
            requestPermission();
        }
    }, [permission]);
    useFocusEffect(
        useCallback(() => {
            setHasScanned(false);
        }, [])
    )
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
                                <Appbar.Content subtitle={"Add a friend"} title={"Scan a QR code"} />
                            </Appbar.Header>
                        </>
                    )
                }
            }}/>
            <CameraView style={{flex: 1}} barcodeScannerSettings={{
                barcodeTypes: ["qr"]
            }} onBarcodeScanned={({data}) => {
                if (hasScanned) return;
                Vibration.vibrate(100);
                setHasScanned(true);
                router.push(`/addfriend/p/${data}`);
            }}/>
        </View>
    )
}