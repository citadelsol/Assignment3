import { View, Text } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import Button from "@/components/Button";

export default function ReceiveScreen() {
  const router = useRouter();

  return (
    <View style={styles.pageContainer}>
      <Button
        title="ligma"
        onPress={() => {
          router.push("/send");
        }}
      ></Button>
    </View>
  );
}
