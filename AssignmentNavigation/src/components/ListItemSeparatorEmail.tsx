import colors from "@/styles/colors";
import { StyleSheet, View } from "react-native";

type propType = {
  color?: string; // color passen in for divider
};

// creating a component that is a long very short rectangle
// that will be in between each row of out Flatlist
// if the user passes in  a color, then it is used
// if no color is passed in, then we willl use a default value

const ListItemSeparator: React.FC<propType> = ({ color }) => {
  return (
    <View
      style={[
        styles.separator,
        {
          backgroundColor: color || colors.lightbackground,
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