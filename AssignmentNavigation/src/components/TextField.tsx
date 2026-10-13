import { View, TextInput } from "react-native";
import React from "react";

import defaultStyles from "@/styles/defaultStyles";
import colors from "@/styles/colors";

type propsType = {
  placeholder: string;
  placeholderTextColor?: string;
  borderColor?: string;
  value: string;
  onChangeText: (newValue: string) => void;
  height?: number;
};

const TextField: React.FC<propsType> = ({
  placeholder,
  placeholderTextColor = colors.text,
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
