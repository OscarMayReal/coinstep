import { Stack } from "expo-router";
import { createContext, useState } from "react";
import { PaperProvider } from "react-native-paper";

export const loggedinUserContext = createContext({
  loggedInUser: null as any,
  setLoggedInUser: (user: any) => {}
});

export default function RootLayout() {
  const [loggedInUser, setLoggedInUser] = useState<any>(null);
  return <PaperProvider theme={{version: 2}}><loggedinUserContext.Provider value={{loggedInUser, setLoggedInUser}}><Stack screenOptions={{headerShown: false}} /></loggedinUserContext.Provider></PaperProvider>;
}
