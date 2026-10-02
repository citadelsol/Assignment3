import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: "Welcome" }} />
      <Stack.Screen name="send" options={{ title: "Sent Emails" }} />
      <Stack.Screen name="receive" options={{ title: "Received Emails" }} />
    </Stack>
  );
}
