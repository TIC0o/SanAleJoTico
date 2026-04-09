import React from 'react';
import { TouchableOpacity, Text, ViewStyle, StyleProp } from 'react-native';
import { styles } from './styles';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const CustomButton: React.FC<Props> = ({ title, onPress, variant = 'primary', icon, style }) => {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[styles.button, styles[variant], style]}
      activeOpacity={0.8}
    >
      {icon}
      <Text style={[
        styles.text, 
        variant === 'secondary' && styles.secondaryText,
        variant === 'outline' && styles.outlineText
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
