import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../../core/styles/home';

export const HomeTitle: React.FC = () => {
  return (
    <View style={styles.titleSection}>
      <Text style={styles.mainTitle}>Mis Contenedores</Text>
    </View>
  );
};
