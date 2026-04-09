import React from 'react';
import { View, Text } from 'react-native';
import { theme } from '../../core/theme';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';

export const Logo: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <View style={styles.iconInner}>
          <Ionicons name="diamond" size={18} color={theme.colors.black} />
        </View>
      </View>
      <Text style={styles.text}>
        SAN<Text style={styles.gold}>ALEJO</Text>
      </Text>
    </View>
  );
};
