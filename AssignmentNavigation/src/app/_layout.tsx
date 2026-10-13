import { UsersProvider } from "@/UsersContext";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    //Part of creating a list that is accessable across all files in the app
    //See: UsersContext.tsx
    <UsersProvider>
      <Slot />
    </UsersProvider>
  );
}
``;
