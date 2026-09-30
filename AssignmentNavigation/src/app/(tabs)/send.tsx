import { View, Text } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import Button from "@/components/Button";

export default function SendScreen() {
  const router = useRouter();

  return (
    <View style={styles.pageContainer}>
      <Button
        title="balls"
        onPress={() => {
          router.push("/send");
        }}
      ></Button>
    </View>
  );
}
