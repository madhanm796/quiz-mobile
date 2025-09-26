import { Stack } from "expo-router";

function RootLayout () {

    return (
        <Stack 
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="index"></Stack.Screen>
            <Stack.Screen name="login"></Stack.Screen>
        </Stack>
    )

}


export default RootLayout;