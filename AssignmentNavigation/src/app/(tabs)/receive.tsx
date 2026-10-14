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
import defaultStyles from "@/styles/defaultStyles";

export default function ReceiveScreen() {
  const [selectedId, setSelectedId] = useState<string>("0");
  const { name } = useLocalSearchParams();
  const { users } = useUsers();

  {
    /* Learnt to find the index of an item in an array based on its characteristics
    from Mozilla Web Docs documentation on the function: 
    https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex */
  }
  var currentUserIndex = users.findIndex((user) => user.username === name);
  console.log(currentUserIndex);

  const handleRowPress = (item: Email) => {
    setSelectedId(item.id);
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
      <Text style={defaultStyles.titleText}>Received Emails</Text>

      {/* Learnt how to make the nested scrolling components work together and take
      input from an array from ChatGPT https://chatgpt.com/share/6acebeda-0ae8-83ea-9623-8435d8018276
      */}
      <ScrollView style={{ height: 300, marginBottom: 20 }} nestedScrollEnabled>
        {users[currentUserIndex].receivedEmails.map((item) => (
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
              : "From: " +
                users[currentUserIndex].receivedEmails[
                  Number.parseInt(selectedId)
                ].from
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
