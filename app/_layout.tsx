import { Stack } from "expo-router";
import { createContext, useState } from "react";
import { MD2LightTheme, PaperProvider } from "react-native-paper";

export const loggedinUserContext = createContext({
  loggedInUser: null as any,
  setLoggedInUser: (user: any) => {}
});

export default function RootLayout() {
  const [loggedInUser, setLoggedInUser] = useState<any>(null);
  return <PaperProvider theme={{version: 2, colors: MD2LightTheme.colors}}><loggedinUserContext.Provider value={{loggedInUser, setLoggedInUser}}><Stack screenOptions={{headerShown: false}} /></loggedinUserContext.Provider></PaperProvider>;
}
