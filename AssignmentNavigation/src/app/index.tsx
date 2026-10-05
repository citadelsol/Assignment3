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

  const { addUser } = useUsers();

  const openTabNav = () => {
    if (name != "" && password != "") {
      setName(name);

      router.push({ pathname: "/(tabs)", params: { name, password } });
    } else alert("Please enter your name and password");
  };

  const createAccount = () => {
    if (newName != "" && newPassword != "") {
      setName(name);
      addUser({
        username: newName,
        password: newPassword,
        sentEmails: null,
        receivedEmails: null,
      });
      router.push({ pathname: "/(tabs)", params: { name, password } });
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

      <Button title="Continue" onPress={openTabNav} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkbackground,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textondark,
    marginBottom: 20,
  },
});
