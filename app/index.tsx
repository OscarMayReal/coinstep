import { loggedinUserContext } from "@/app/_layout";
import { Stack, useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Alert, Text, View } from "react-native";
import { Appbar, Button, TextInput, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";
import { supabase } from '../lib/supabase';



export default function Index() {
  const {setLoggedInUser, loggedInUser} = useContext(loggedinUserContext);
  const router = useRouter();
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [routes, setRoutes] = useState([
    { key: 'signin', title: 'Sign In' },
    { key: 'signup', title: 'Sign Up' },
  ]);
  const renderScene = SceneMap({
    signin: () => <SignIn />,
    signup: () => <SignUp />,
  });
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setLoggedInUser(session?.user)
      }
    })
    supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setLoggedInUser(session?.user)
        router.replace("/main/steps")
      }
    })
  }, [])
  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Stack.Screen options={{headerShown: true, header: () => {
        return (
          <>
            <View style={{height: safeAreaInsets.top, backgroundColor: theme.colors.primary}}>
              <View style={{height: safeAreaInsets.top, backgroundColor: "rgba(0, 0, 0, 0.2)"}} />
            </View>
            <Appbar.Header statusBarHeight={0} style={{height: 65}}>
                <Appbar.Content title="CoinStep" />
            </Appbar.Header>  
          </>
        )
      }}} />
      <TabView
        style={{zIndex: 1}}
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        renderTabBar={props => <TabBar style={{backgroundColor: theme.colors.primary}} {...props} />}
      />
    </View>
  );
}

function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {setLoggedInUser} = useContext(loggedinUserContext);
    const router = useRouter();
    return (
        <View style={{padding: 20, gap: 15}}>
           <Text>Welcome back</Text>
           <TextInput style={{backgroundColor: "transparent"}} label="Email" value={email} onChangeText={setEmail} mode="outlined" />
           <TextInput secureTextEntry autoCapitalize="none" style={{backgroundColor: "transparent"}} label="Password" value={password} onChangeText={setPassword} mode="outlined" />
           <Button icon="login" mode="contained" onPress={async () => {
              supabase.auth.signInWithPassword({email, password}).then(({data}) => {
                if (data.user) {
                  setLoggedInUser(data.user)
                  router.replace("/main/steps")
                } else {
                  Alert.alert("Error", "Invalid email or password")
                }
              })
           }}>Sign In</Button>
        </View>
    )
}

function SignUp() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const {setLoggedInUser} = useContext(loggedinUserContext);
    const router = useRouter();
    return (
        <View style={{padding: 20, gap: 15}}>
            <Text>Welcome to CoinStep</Text>
            <TextInput style={{backgroundColor: "transparent"}} label="Name" value={name} onChangeText={setName} mode="outlined" />
            <TextInput style={{backgroundColor: "transparent"}} label="Email" value={email} onChangeText={setEmail} mode="outlined" />
            <TextInput secureTextEntry autoCapitalize="none" style={{backgroundColor: "transparent"}} label="Password" value={password} onChangeText={setPassword} mode="outlined" />
            <Button icon="account-plus" mode="contained" onPress={async () => {
              supabase.auth.signUp({email, password, options: {data: {full_name: name}}}).then(({data}) => {
                if (data.user) {
                  setLoggedInUser(data.user)
                  router.replace("/main/steps")
                } else {
                  Alert.alert("Error", "Invalid email or password")
                }
              })
            }}>Sign Up</Button>
        </View>
    )
}
