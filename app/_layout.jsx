import { Stack } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";
import ContextProvider from './context/ContextProvider';

export default function RootLayout() {


  return (
    // <StatusBar style={'light'}> 
    // <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent'}}>
      <ContextProvider>
        <Stack screenOptions={{ headerShown: false }}></Stack>
      </ContextProvider>
    // </SafeAreaView>
    // </StatusBar>
  );
}
