import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps, StyleProp, ViewStyle } from 'react-native';
import { styles } from './styles';
import { theme } from '../../core/theme';

interface Props extends TextInputProps {
  label: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const TextField: React.FC<Props> = ({ label, containerStyle, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          props.style
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={theme.colors.textMuted}
        {...props}
      />
    </View>
  );
};
