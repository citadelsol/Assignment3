import { View, Text, FlatList } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import Button from "@/components/Button";
import ListItem from "@/components/ListItemEmail";
import ListItemSeparator from "@/components/ListItemSeparatorEmail";
import { Email, useUsers } from "@/UsersContext";
import { useState } from "react";
import { Card } from "react-native-paper";

export default function ReceiveScreen() {
  const router = useRouter();

  const [selectedId, setSelectedId] = useState<string>("");
  const { users } = useUsers();

  const { name } = useLocalSearchParams();

  //return (
  //  <View style={styles.pageContainer}>
  //    <FlatList
  //      data={users. /* specific user */ .receivedEmails}
  //      keyExtractor={(item: Email) => item.id}
  //      extraData={selectedId}
  //      ItemSeparatorComponent={() => <ListItemSeparator color="#3c0d41" />}
  //      renderItem={({ item }) => (
  //        <ListItem
  //          item={item}
  //          isSelected={item.id === selectedId}
  //          onPress={/* open page */}
  //        ></ListItem>
  //      )}
  //    />
  //
  //    <Card>
  //      <Card.Title title={/* selectedId to Email title somehow */}/>
  //      <Card.Content>
  //        <Text>{/* selectedId to Email body somehow */}</Text>
  //      </Card.Content>
  //    </Card>
  //  </View>
  //);
}
