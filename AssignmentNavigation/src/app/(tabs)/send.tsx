import { View, Text } from "react-native";
import styles from "@/styles/defaultStyles";
import { useRouter } from "expo-router";
import { useState } from "react";
import { AnimatedFAB } from "react-native-paper";
import colors from "@/styles/colors";

export default function SendScreen() {
  const router = useRouter();
  const [isExtended, setIsExtended] = useState<boolean>(false);

  return (
    <View style={styles.pageContainer}>
      <AnimatedFAB
        icon={"plus"}
        label={"New Email"}
        extended={isExtended}
        onLongPress={() => {
          setIsExtended(!isExtended);
        }}
        onPress={() => {
          if (isExtended == true) setIsExtended(false);

          //new email fxn
        }}
        color="#ffffff"
        style={{
          bottom: 40,
          right: 40,
          position: "absolute",
          backgroundColor: colors.secondary,
        }}
      />
    </View>
  );
}
