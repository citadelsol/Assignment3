import { View, Text, FlatList } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { AnimatedFAB, Card } from "react-native-paper";
import colors from "@/styles/colors";
import ListItemSeparator from "@/components/ListItemSeparatorEmail";
import ListItem from "@/components/ListItemEmail";
import { Email, User, useUsers } from "@/UsersContext";
import TextField from "@/components/TextField";
import Button from "@/components/Button";

export default function SendScreen() {
  const router = useRouter();

  const [isExtended, setIsExtended] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>("");

  const { name } = useLocalSearchParams();

  const { users } = useUsers();

  const [currentUserIndex, setCurrentUserIndex] = useState<number>(-1);

  const [recepient, setRecepient] = useState<string>("");
  const [newEmailTitle, setNewEmailTitle] = useState<string>("");
  const [newEmailBody, setNewEmailBody] = useState<string>("");

  useEffect(() => {
    for (let i = 0; i < users.length; i++) {
      if (users[i].username === name) {
        setCurrentUserIndex(i);
      }
    }
    console.log(currentUserIndex);
  });

  //const handleRowPress = (item: Email) => {
  //  setSelectedId(item.id);
  //};
  //
  //const handleEmailSend = (to: string, from: string) => {
  //  var toIndex = -1;
  //  for (let i = 0; i < users.length; i++) {
  //    if (users[i].username === to) {
  //      toIndex = i;
  //    }
  //  }
  //
  //  users[toIndex].receivedEmails.push({
  //    from: from,
  //    to: to,
  //    title: newEmailTitle,
  //    body: newEmailBody,
  //    id: users[toIndex].receivedEmails.length.toString(),
  //  });
  //};
  //
  //return (
  //  <View style={styles.pageContainer}>
  //    <FlatList
  //      data={users[userIndex].sentEmails} //look at lesson 12 -- state passthrough
  //      keyExtractor={(item: Email) => item.id}
  //      extraData={selectedId}
  //      ItemSeparatorComponent={() => <ListItemSeparator color="#3c0d41" />}
  //      renderItem={({ item }) => (
  //        <ListItem
  //          item={item}
  //          isSelected={item.id === selectedId}
  //          onPress={handleRowPress}
  //        ></ListItem>
  //      )}
  //    />
  //    <Card>
  //      <Card.Title
  //        title={users[userIndex].sentEmails[Number.parseInt(selectedId)].title}
  //        subtitle={
  //          users[userIndex].sentEmails[Number.parseInt(selectedId)].from
  //        }
  //      />
  //      <Card.Content>
  //        <Text>
  //          {users[userIndex].sentEmails[Number.parseInt(selectedId)].body}
  //        </Text>
  //      </Card.Content>
  //    </Card>
  //    //write email stuff 3 textboxes-recepient, title, body, and one button to
  //    send
  //    <View>
  //      <TextField
  //        placeholder="Recepient Username"
  //        value={recepient}
  //        onChangeText={setRecepient}
  //      ></TextField>
  //      <TextField
  //        placeholder="Email Title"
  //        value={newEmailTitle}
  //        onChangeText={setNewEmailTitle}
  //      ></TextField>
  //      <TextField
  //        placeholder="Email Body"
  //        value={newEmailBody}
  //        onChangeText={setNewEmailBody}
  //      ></TextField>
  //      <Button
  //        title="Send"
  //        onPress={() => {
  //          handleEmailSend(recepient, users[userIndex].username);
  //        }}
  //      ></Button>
  //    </View>
  //  </View>
  //);
}
