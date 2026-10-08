import { View, Text, FlatList, ScrollView } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useLayoutEffect, useState } from "react";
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
  const [selectedId, setSelectedId] = useState<string>("0");

  const { name } = useLocalSearchParams();

  const { users } = useUsers();

  //const [currentUserIndex, setCurrentUserIndex] = useState<number>(-1);
  var currentUserIndex = users.findIndex((user) => user.username === name);
  console.log(currentUserIndex);

  const [recepient, setRecepient] = useState<string>("");
  const [newEmailTitle, setNewEmailTitle] = useState<string>("");
  const [newEmailBody, setNewEmailBody] = useState<string>("");

  const handleRowPress = (item: Email) => {
    setSelectedId(item.id);
  };

  const handleEmailSend = (to: string, from: string) => {
    var toIndex = users.findIndex((user) => user.username === to);

    if (toIndex === -1) {
      alert(
        "The user you are trying to send an email to does not exist. Please check the username and try again.",
      );
      return;
    }

    users[currentUserIndex].sentEmails.push({
      from: from,
      to: to,
      title: newEmailTitle,
      body: newEmailBody,
      id: users[currentUserIndex].sentEmails.length.toString(),
    });

    users[toIndex].receivedEmails.push({
      from: from,
      to: to,
      title: newEmailTitle,
      body: newEmailBody,
      id: users[toIndex].receivedEmails.length.toString(),
    });
  };

  return (
    <ScrollView
      style={{
        flexDirection: "column",
        paddingTop: 75,
        backgroundColor: colors.darkbackground,
      }}
      contentContainerStyle={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 10,
          color: colors.primarylight,
        }}
      >
        Sent Emails
      </Text>
      <FlatList
        data={users[currentUserIndex].sentEmails} //look at lesson 12 -- state passthrough
        keyExtractor={(item: Email) => item.id}
        extraData={selectedId}
        ItemSeparatorComponent={() => <ListItemSeparator />}
        renderItem={({ item }) => (
          <ListItem
            item={item}
            isSelected={item.id === selectedId}
            onPress={handleRowPress}
          ></ListItem>
        )}
        style={{ height: 300, marginBottom: 50 }}
      />

      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 10,
          color: colors.primarylight,
        }}
      >
        Email Contents
      </Text>
      <Card
        style={{ marginTop: 10, marginBottom: 10, width: 350, height: 600 }}
      >
        <Card.Title
          title={
            users[currentUserIndex].sentEmails.length == 0
              ? "No Emails Sent"
              : users[currentUserIndex].sentEmails[Number.parseInt(selectedId)]
                  .title
          }
          titleStyle={{ fontSize: 24, fontWeight: "bold" }}
          subtitle={
            users[currentUserIndex].sentEmails.length == 0
              ? "You haven't sent any sent emails yet!"
              : "To: " +
                users[currentUserIndex].sentEmails[Number.parseInt(selectedId)]
                  .to
          }
          subtitleStyle={{ fontSize: 18 }}
        />
        <Card.Content>
          <Text>
            {users[currentUserIndex].sentEmails.length == 0
              ? ""
              : users[currentUserIndex].sentEmails[Number.parseInt(selectedId)]
                  .body}
          </Text>
        </Card.Content>
      </Card>

      <View
        style={{
          paddingTop: 50,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 10,
            color: colors.primarylight,
          }}
        >
          New Email
        </Text>
        <TextField
          placeholder="Recepient Username"
          value={recepient}
          onChangeText={setRecepient}
        ></TextField>
        <TextField
          placeholder="Email Title"
          value={newEmailTitle}
          onChangeText={setNewEmailTitle}
        ></TextField>
        <TextField
          placeholder="Email Body"
          value={newEmailBody}
          onChangeText={setNewEmailBody}
          height={200}
        ></TextField>
        <Button
          title="Send"
          onPress={() => {
            handleEmailSend(recepient, users[currentUserIndex].username);
          }}
        ></Button>
      </View>
    </ScrollView>
  );
}
