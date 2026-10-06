import { View, Text, FlatList } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import { useState } from "react";
import { AnimatedFAB, Card } from "react-native-paper";
import colors from "@/styles/colors";
import ListItemSeparator from "@/components/ListItemSeparatorEmail";
import ListItem from "@/components/ListItemEmail";
import { Email, User, useUsers } from "@/UsersContext";

export default function SendScreen() {
  const router = useRouter();
  const [isExtended, setIsExtended] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>("");

  const { users } = useUsers();
}
