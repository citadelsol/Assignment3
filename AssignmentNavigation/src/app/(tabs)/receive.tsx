import { View, Text, FlatList } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import Button from "@/components/Button";

export default function ReceiveScreen() {
  const router = useRouter();
  const myArray = [1, 2, 3, 4, 5, 6, 7, 10];

  return (
    <View style={styles.pageContainer}>
      <FlatList data={myArray} renderItem={({ item }) => <Text>{item}</Text>} />
      <Button
        title="recieed"
        onPress={() => {
          router.push("/send");
        }}
      ></Button>
    </View>
  );
}
