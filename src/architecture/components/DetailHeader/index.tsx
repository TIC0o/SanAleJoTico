import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../core/theme';
import { Contenedor } from '../../core/types';
import { styles } from '../../core/styles/detail';

interface Props {
  contenedor: Contenedor | null;
}

export const DetailHeader: React.FC<Props> = ({ contenedor }) => {
  return (
    <View style={styles.headerInfo}>
      <View style={styles.headerTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.subtitle}>Ubicación</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={theme.colors.accent} />
            <Text style={styles.locationText}>{contenedor?.ubicacion}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.descText}>{contenedor?.descripcion}</Text>
    </View>
  );
};
