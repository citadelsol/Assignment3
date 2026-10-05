import { View, Text, FlatList } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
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

  const { name } = useLocalSearchParams();

  const { users } = useUsers();

  var userIndex = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === name) {
      userIndex = i;
    }
  }

  return (
    <View style={styles.pageContainer}>
      <FlatList
        data={users[userIndex].sentEmails} //look at lesson 12 -- state passthrough
        keyExtractor={(item: Email) => item.id}
        extraData={selectedId}
        ItemSeparatorComponent={() => <ListItemSeparator color="#3c0d41" />}
        renderItem={({ item }) => (
          <ListItem
            item={item}
            isSelected={item.id === selectedId}
            onPress={
              /* open page */ () => {
                console.log("suspicious");
              }
            }
          ></ListItem>
        )}
      />
      <Card>
        <Card.Title title={/* selectedId to Email title somehow */} />
        <Card.Content>
          <Text>{/* selectedId to Email body somehow */}</Text>
        </Card.Content>
      </Card>
      //write email stuff 3 textboxes-recepient, title, body, and one button to
      send
      <AnimatedFAB
        icon={"plus"}
        label={"New Email"}
        extended={isExtended}
        onLongPress={() => {
          setIsExtended(!isExtended);
        }}
        onPress={() => {
          if (isExtended == true) setIsExtended(false);

          //new email fxn
        }}
        color="#ffffff"
        style={{
          bottom: 40,
          right: 40,
          position: "absolute",
          backgroundColor: colors.secondary,
        }}
      />
    </View>
  );
}
