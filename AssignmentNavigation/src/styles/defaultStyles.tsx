import { StyleSheet } from "react-native";
import colors from "./colors";

const defaultStyles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  titleText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: colors.text,
  },
  Scrollview: {
    flexDirection: "column",
    paddingTop: 75,
    backgroundColor: colors.background,
  },
  inputBoxes: {
    padding: 5,
    width: 350,
    marginVertical: 5,
    borderWidth: 2,
    fontSize: 16,
    color: colors.text,
    borderRadius: 5,
    textAlign: "center",
  },
  buttonContainer: {
    borderWidth: 2,
    borderRadius: 10,
    borderColor: colors.darkgrey,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginHorizontal: 5,
  },
  buttonText: {
    fontSize: 32,
    fontStyle: "italic",
    fontWeight: "600",
    textAlign: "center",
  },
});

export default defaultStyles;
