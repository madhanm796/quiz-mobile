import { Stack } from "expo-router";

export function _Layout () {
    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="index" redirect="quiz" />
        </Stack>
    )
}