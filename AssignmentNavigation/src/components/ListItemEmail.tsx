import colors from "@/styles/colors";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

// declare data type for props here
// Denna recognises that this seems silly to declare this here as well
// We will learn late rthis week how to declare in externally

//datatype for each item in  a row of the Flatlist
type User = {
  username: string;
  password: string;
  sentEmails: Email[] | null;
  receivedEmails: Email[] | null;
};

type Email = {
  title: string;
  body: string;
  from: string;
  to: string;
  id: string;
};
// create a datatype for the props. Notice, one of the items
// is of type dataType

type propsType = {
  item: Email;
  isSelected: boolean;
  onPress: (item: Email) => void;
};

const ListItem: React.FC<propsType> = ({ item, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.titleContainer,
        {
          backgroundColor: isSelected ? colors.primary : colors.secondary,
        },
      ]}
      onPress={() => onPress(item)}
    >
      <Text
        style={[
          styles.titleText,
          {
            color: isSelected ? colors.primary : colors.darkgrey,
          },
        ]}
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );
};

export default ListItem;

const styles = StyleSheet.create({
  titleContainer: {
    marginTop: 5,
    width: 300,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  titleText: {
    fontSize: 24,
    padding: 10,
  },
  list: {
    backgroundColor: colors.secondary,
    padding: 5,
    height: 60,
    width: 350,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginTop: 5,
  },
  text: {
    color: colors.primarylight,
    fontSize: 20,
  },
});