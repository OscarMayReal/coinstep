import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Dimensions, Image, Text, View } from "react-native";
import PagerView from "react-native-pager-view";
import { FAB, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Tutorial() {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
    const params = useLocalSearchParams();
    const pagerRef = useRef<PagerView>(null);
    const [currentPage, setCurrentPage] = useState(0);
    return (
        <View style={{flex: 1, position: "relative"}}>
            <PagerView style={{flex: 1}} initialPage={0} onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)} ref={pagerRef} >
                <View style={{flex: 1, backgroundColor: theme.colors.primary, alignItems: "center", justifyContent: "center"}}>
                    <Image source={require("@/assets/illustrations/coin.png")} style={{width: 100, height: 110, marginBottom: 10}} />
                    <Text style={{fontSize: 30, color: "white", marginBottom: 10}}>Welcome to CoinStep</Text>
                    <Text style={{fontSize: 20, color: "white"}}>Walk, earn coins, beat your friends</Text>
                </View>
                <View style={{flex: 1}}>
                    <Text>Page 2</Text>
                </View>
                <View style={{flex: 1}}>
                    <Text>Page 3</Text>
                </View>
            </PagerView>
            <FabPageSwitcher pagerRef={pagerRef} currentPage={currentPage} />
        </View>
    )
}

export function FabPageSwitcher({pagerRef, currentPage}: {pagerRef: React.RefObject<PagerView>, currentPage: number}) {
    const safeAreaInsets = useSafeAreaInsets();
    const {width} = Dimensions.get("window");
    return (
        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", position: "absolute", bottom: safeAreaInsets.bottom + 20, left: 20, right: 20, width: width - 40, padding: 20}}>
            {currentPage === 0 && <View />}
            {currentPage > 0 && <FAB icon={currentPage === 0 ? "close" : "arrow-left"} onPress={() => pagerRef.current?.setPage(currentPage - 1)} />}
            <FAB icon={currentPage === 2 ? "check" : "arrow-right"} onPress={() => pagerRef.current?.setPage(currentPage + 1)} />
            {currentPage === 0 && <View />}
        </View>
    )
}