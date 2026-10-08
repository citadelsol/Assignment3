import { View, Text, FlatList, ScrollView } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import Button from "@/components/Button";
import ListItem from "@/components/ListItemEmail";
import ListItemSeparator from "@/components/ListItemSeparatorEmail";
import { Email, useUsers } from "@/UsersContext";
import { useState } from "react";
import { Card } from "react-native-paper";
import TextField from "@/components/TextField";
import colors from "@/styles/colors";

export default function ReceiveScreen() {
  const router = useRouter();
  const myArray = [1, 2, 3, 4, 5, 6, 7, 10];

  const [isExtended, setIsExtended] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>("0");

  const { name } = useLocalSearchParams();

  const { users } = useUsers();

  //const [currentUserIndex, setCurrentUserIndex] = useState<number>(-1);
  var currentUserIndex = users.findIndex((user) => user.username === name);
  console.log(currentUserIndex);

  const handleRowPress = (item: Email) => {
    setSelectedId(item.id);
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
        Received Emails
      </Text>
      <FlatList
        data={users[currentUserIndex].receivedEmails} //look at lesson 12 -- state passthrough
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
            users[currentUserIndex].receivedEmails.length == 0
              ? "No Emails Yet"
              : users[currentUserIndex].receivedEmails[
                  Number.parseInt(selectedId)
                ].title
          }
          titleStyle={{ fontSize: 24, fontWeight: "bold" }}
          subtitle={
            users[currentUserIndex].receivedEmails.length == 0
              ? "You haven't recieved any emails yet!"
              : "To: " +
                users[currentUserIndex].receivedEmails[
                  Number.parseInt(selectedId)
                ].to
          }
          subtitleStyle={{ fontSize: 18 }}
        />
        <Card.Content>
          <Text>
            {users[currentUserIndex].receivedEmails.length == 0
              ? ""
              : users[currentUserIndex].receivedEmails[
                  Number.parseInt(selectedId)
                ].body}
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}
