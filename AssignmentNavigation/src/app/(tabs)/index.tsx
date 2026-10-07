import { View, Text } from "react-native";
import styles from "@/styles/defaultStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import Button from "@/components/Button";

export default function IndexScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams();

  console.log(name);

  return (
    <View style={styles.pageContainer}>
      <Button
        title="Send/Sent Emails"
        onPress={() => {
          router.push({ pathname: "/send", params: { name } });
        }}
      ></Button>
      <Button
        title="Received Emails"
        onPress={() => {
          router.push({ pathname: "/receive", params: { name } });
        }}
      ></Button>
    </View>
  );
}
