import Button from "@/components/Button";
import TextField from "@/components/TextField";
import colors from "@/styles/colors";
import { useUsers } from "@/UsersContext";
import { UsersProvider, User, Email } from "@/UsersContext";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function IndexScreen() {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [newName, setNewName] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");

  const { addUser, users } = useUsers();
  useEffect(() => {
    addUser({
      username: "tanav",
      password: "password123",
      sentEmails: [
        {
          title: "excuse me sir",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "string",
        },
      ],
      receivedEmails: [
        {
          title: "i really dont belong here",
          body: "im sure youve heard the tune before",
          from: "charlie",
          to: "tanav",
          id: "string",
        },
      ],
    });
  }, [addUser]);

  const openTabNav = () => {
    if (name != "" && password != "") {
      var correctPassword = false;
      for (let i = 0; i < users.length; i++) {
        if (name == users[i].username) {
          if (password == users[i].password) {
            setName(name);
            router.push({ pathname: "/(tabs)", params: { name, password } });
          } else alert("Your username or password is incorrect");
        }
      }
    } else alert("Please enter your name and password");
  };

  useEffect(() => {
    addUser({
      username: "tanav",
      password: "password123",
      sentEmails: [
        {
          title: "excuse me sir",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "0",
        },
        {
          title: "excuse me sir 2",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "1",
        },
        {
          title: "excuse me sir 3",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "2",
        },
        {
          title: "excuse me sir 4",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "3",
        },
        {
          title: "excuse me sir 5",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "4",
        },
        {
          title: "excuse me sir 6",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "5",
        },
        {
          title: "excuse me sir 7",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "6",
        },
      ],
      receivedEmails: [
        {
          title: "i really dont belong here",
          body: "im sure youve heard the tune before",
          from: "charlie",
          to: "tanav",
          id: "0",
        },
      ],
    });
    
    addUser({
      username: "tanmay",
      password: "password456",
      sentEmails: [
        {
          title: "i really dont belong here",
          body: "im sure youve heard the tune before",
          from: "charlie",
          to: "tanav",
          id: "0",
        },],
      receivedEmails: [
        {
          title: "excuse me sir 7",
          body: "i think theres someone youve confused me for",
          from: "tanav",
          to: "charlie",
          id: "6",
        },
      ],
    });
  }, [addUser]);

  const createAccount = () => {
    if (newName != "" && newPassword != "") {
      var noOverlaps = true;
      for (let i = 0; i < users.length; i++) {
        if (newName == users[i].username) {
          noOverlaps = false;
        }
      }
      if (noOverlaps) {
        setName(name);
        addUser({
          username: newName,
          password: newPassword,
          sentEmails: null,
          receivedEmails: null,
        });
        //router.push({ pathname: "/(tabs)", params: { name, password } });
        console.log("goon created");
      }
    } else alert("Please enter your name and password");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login</Text>
      <TextField placeholder="Username" value={name} onChangeText={setName} />

      <TextField
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Continue" onPress={openTabNav} />

      {/*Create account below and login above */}
      <Text style={[styles.text, { paddingTop: 50 }]}>Create Account</Text>
      <TextField
        placeholder="Username"
        value={newName}
        onChangeText={setNewName}
      />

      <TextField
        placeholder="Password"
        value={newPassword}
        onChangeText={setNewPassword}
      />

      <Button title="Continue" onPress={createAccount} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightbackground,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 20,
  },
});
