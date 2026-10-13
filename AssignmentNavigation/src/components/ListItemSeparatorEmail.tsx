import colors from "@/styles/colors";
import { StyleSheet, View } from "react-native";

type propType = {
  color?: string;
};

const ListItemSeparator: React.FC<propType> = ({ color }) => {
  return (
    <View
      style={[
        styles.separator,
        {
          backgroundColor: color || colors.background,
        },
      ]}
    />
  );
};

export default ListItemSeparator;

const styles = StyleSheet.create({
  separator: {
    height: 6,
    width: "100%",
  },
});
