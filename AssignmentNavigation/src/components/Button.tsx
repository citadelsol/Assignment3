// rnfes
import { StyleSheet, Text, TouchableHighlight } from "react-native";
import React from "react";
import colors from "@/styles/colors";

type propsType = {
  title: string;
  color?: string; // optional prop, we will give it a default value
  textColor?: string; // optional
  underlayColor?: string;
  onPress: () => void;
  height?: number;
  width?: number;
};

const Button: React.FC<propsType> = ({
  title,
  color = colors.primary,
  textColor = colors.lightbackground,
  underlayColor = colors.darkgrey,
  height = 90,
  width = 200,
  onPress,
}) => {
  return (
    <TouchableHighlight
      style={[
        styles.buttonContainer,
        { backgroundColor: color, height: height, width: width },
      ]}
      onPress={onPress}
      underlayColor={underlayColor}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
    </TouchableHighlight>
  );
};

export default Button;

const styles = StyleSheet.create({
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
