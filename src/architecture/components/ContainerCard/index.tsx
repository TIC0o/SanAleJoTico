import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../../core/theme';
import { Contenedor } from '../../core/types';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';

interface Props {
  contenedor: Contenedor;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ContainerCard: React.FC<Props> = ({ contenedor, onPress, onEdit, onDelete }) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress} 
      activeOpacity={0.9}
    >
      <View style={styles.card}>
        <View style={styles.contentWrapper}>
          <View style={styles.iconWrapper}>
            <Ionicons name="archive" size={28} color={theme.colors.primary} />
          </View>
          
          <View style={styles.infoSection}>
            <Text style={styles.nombre} numberOfLines={1}>{contenedor.nombre}</Text>
            <View style={styles.ubicacionRow}>
              <Ionicons name="location-outline" size={14} color={theme.colors.primary} />
              <Text style={styles.ubicacion} numberOfLines={1}>{contenedor.ubicacion}</Text>
            </View>
          </View>
          
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
        </View>

        {contenedor.descripcion ? (
          <Text style={styles.descripcion} numberOfLines={2}>
            "{contenedor.descripcion}"
          </Text>
        ) : null}

        <View style={styles.actionContainer}>
          <TouchableOpacity 
            onPress={onEdit} 
            style={styles.btnAction}
            activeOpacity={0.7}
          >
            <Ionicons name="create-outline" size={16} color={theme.colors.primary} />
            <Text style={[styles.btnText, { color: theme.colors.primary }]}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={onDelete} 
            style={styles.btnAction}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={16} color={theme.colors.error} />
            <Text style={[styles.btnText, { color: theme.colors.error }]}>Borrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
