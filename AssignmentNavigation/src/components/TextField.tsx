import { View, TextInput } from "react-native";
import React from "react";

import defaultStyles from "@/styles/defaultStyles";
import colors from "@/styles/colors";
/*
This component is similar to the TextInput but allows
the user to pass in a state var and its update function
*/

type propsType = {
  placeholder: string;
  placeholderTextColor?: string;
  borderColor?: string;
  value: string; // The current value of the TextField
  onChangeText: (newValue: string) => void; // The function to update the value
  height?: number;
};

const TextField: React.FC<propsType> = ({
  placeholder,
  placeholderTextColor = colors.textondark,
  borderColor = colors.primary,
  value,
  onChangeText,
  height = 40,
}) => {
  return (
    <View>
      <TextInput
        style={[
          defaultStyles.inputBoxes,
          { borderColor: borderColor, height: height },
        ]}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default TextField;
