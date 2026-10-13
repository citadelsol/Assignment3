// rnfes
import { StyleSheet, Text, TouchableHighlight } from "react-native";
import React from "react";
import colors from "@/styles/colors";
import defaultStyles from "@/styles/defaultStyles";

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
  textColor = colors.background,
  underlayColor = colors.darkgrey,
  height = 90,
  width = 200,
  onPress,
}) => {
  return (
    <TouchableHighlight
      style={[
        defaultStyles.buttonContainer,
        { backgroundColor: color, height: height, width: width },
      ]}
      onPress={onPress}
      underlayColor={underlayColor}
    >
      <Text style={[defaultStyles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableHighlight>
  );
};

export default Button;
