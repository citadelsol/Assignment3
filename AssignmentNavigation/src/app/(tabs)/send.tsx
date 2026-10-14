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
import defaultStyles from "@/styles/defaultStyles";

export default function SendScreen() {
  const [selectedId, setSelectedId] = useState<string>("0");
  const { name } = useLocalSearchParams();
  const { users } = useUsers();

  /* Learnt to find the index of an item in an array based on its characteristics
    from Mozilla Web Docs documentation on the function: 
    https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex */
  var currentUserIndex = users.findIndex((user) => user.username === name);
  console.log(currentUserIndex);

  const [recepient, setRecepient] = useState<string>("");
  const [newEmailTitle, setNewEmailTitle] = useState<string>("");
  const [newEmailBody, setNewEmailBody] = useState<string>("");
  //state value of current sent emails, which is a list of email objects
  const [sentEmails, setSentEmails] = useState<Email[]>([]);
  const [emailUpdate, setEmailUpdate] = useState(0);

  //Learnt using useEffect to recognize updating an array from ChatGPT
  //https://chatgpt.com/share/6acec271-5290-83e9-a250-57f1124ff7a0
  useEffect(() => {
    //ensures immediate update of list of emails when sending a new email
    setSentEmails([...users[currentUserIndex].sentEmails]);
  }, [users, currentUserIndex, emailUpdate]);

  const handleRowPress = (item: Email) => {
    setSelectedId(item.id);
  };

  const handleEmailSend = (to: string, from: string) => {
    var toIndex = users.findIndex((user) => user.username === to);

    if (toIndex == -1) {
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
    alert("Email Sent!");
    setEmailUpdate((previous) => previous + 1);
  };

  return (
    /* Learnt to have an scrolling webpage from finding ScrollView in the React Native documentation:
      https://reactnative.dev/docs/scrollview
    */
    <ScrollView
      style={defaultStyles.Scrollview}
      contentContainerStyle={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={defaultStyles.titleText}>Sent Emails</Text>
      {/* Learnt how to make the nested scrolling components work together and take
      input from an array from ChatGPT https://chatgpt.com/share/6acebeda-0ae8-83ea-9623-8435d8018276
      */}
      <ScrollView style={{ height: 300, marginBottom: 20 }} nestedScrollEnabled>
        {sentEmails.map((item) => (
          <View key={item.id}>
            <ListItem
              item={item}
              isSelected={item.id === selectedId}
              onPress={handleRowPress}
            />
            <ListItemSeparator />
          </View>
        ))}
      </ScrollView>

      <Text style={defaultStyles.titleText}>Email Contents</Text>
      {/* Learnt to use the Card component from the React Native Paper documentation and
          the slides we did in class:
          https://docs.google.com/presentation/d/1kzSMMo0KrM_8sONnmmh5pssPPl659rP0Ae7QhpfDlYU/edit?slide=id.g3fb79187725_7_0#slide=id.g3fb79187725_7_0 (Slide 8)
          https://oss.callstack.com/react-native-paper/docs/components/Card/Card
      */}
      <Card
        style={{ marginTop: 10, marginBottom: 10, width: 350, height: 600 }}
      >
        <Card.Title
          title={
            sentEmails.length == 0
              ? "No Emails Sent"
              : sentEmails[Number.parseInt(selectedId)].title
          }
          titleStyle={{ fontSize: 24, fontWeight: "bold" }}
          subtitle={
            sentEmails.length == 0
              ? "You haven't sent any sent emails yet!"
              : "To: " + sentEmails[Number.parseInt(selectedId)].to
          }
          subtitleStyle={{ fontSize: 18 }}
        />
        <Card.Content>
          <Text>
            {sentEmails.length == 0
              ? ""
              : sentEmails[Number.parseInt(selectedId)].body}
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
        <Text style={defaultStyles.titleText}>New Email</Text>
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
