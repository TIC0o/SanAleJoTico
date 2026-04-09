import React from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import { theme } from '../../core/theme';
import { OBJECT_ICONS } from '../../core/types/icons';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';

interface Props {
  selectedIcon: string;
  onSelect: (icon: string) => void;
}

export const IconPicker: React.FC<Props> = ({ selectedIcon, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Elegir Icono</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {Object.keys(OBJECT_ICONS).map((iconKey) => {
          const isSelected = selectedIcon === iconKey;
          return (
            <TouchableOpacity
              key={iconKey}
              style={[
                styles.iconItem,
                isSelected && styles.iconItemSelected
              ]}
              onPress={() => onSelect(iconKey)}
            >
              <Ionicons 
                name={OBJECT_ICONS[iconKey] as any} 
                size={24} 
                color={isSelected ? theme.colors.white : theme.colors.primary} 
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
