import { UsersProvider } from "@/UsersContext";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <UsersProvider>
      <Slot />
    </UsersProvider>
  );
}
``;
