import React from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { styles } from './styles';

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const Card: React.FC<Props> = ({ children, style }) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};
