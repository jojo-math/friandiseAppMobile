import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen name="index" options={{title:"Home"}}></Stack.Screen>
    <Stack.Screen name="views/about" options={{title:"A propos"}}></Stack.Screen>
    <Stack.Screen name="views/td1" options={{title:"TD 1"}}></Stack.Screen>
  </Stack>
  );
}
