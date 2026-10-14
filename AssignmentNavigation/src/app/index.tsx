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
    const fetchData = async () => {
      for (let i = 1; i <= 10; i++) {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users/${i}",
        );

        const sampleUserData = await response.json();

        addUser({
          username: sampleUserData.username,
          password: sampleUserData.company.name,
          sentEmails: [],
          receivedEmails: [],
        });
      }
    };

    fetchData();
  }, []);

  const openTabNav = () => {
    if (name != "" && password != "") {
      var correctPassword = false;
      for (let i = 0; i < users.length; i++) {
        if (name === users[i].username) {
          if (password === users[i].password) {
            correctPassword = true;
            setName(name);
            router.push({ pathname: "/(tabs)", params: { name, password } });
          }
        }
      }
      if (!correctPassword) {
        alert("Your username or password is incorrect");
      }
    } else alert("Please enter your name and password");
  };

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
          sentEmails: [],
          receivedEmails: [],
        });
        console.log("account created");
        alert("Account Created");
      } else {
        alert("Account Already Exists");
      }
    } else alert("Please enter your name and password");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EMAIL</Text>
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
    backgroundColor: colors.background,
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
