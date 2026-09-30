import { View, Text } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import Button from "@/components/Button";

export default function IndexScreen() {
  const router = useRouter();

  return (
    <View style={styles.pageContainer}>
      <Button
        title="etw"
        onPress={() => {
          router.push("/send");
        }}
      ></Button>
      <Button
        title="etw"
        onPress={() => {
          router.push("/receive");
        }}
      ></Button>
    </View>
  );
}
