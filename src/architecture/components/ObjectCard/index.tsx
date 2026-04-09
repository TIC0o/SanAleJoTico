import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Card } from '../Card';
import { theme } from '../../core/theme';
import { Objeto } from '../../core/types';
import { OBJECT_ICONS } from '../../core/types/icons';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';

interface Props {
  objeto: Objeto;
  onEdit: () => void;
  onDelete: () => void;
}

export const ObjectCard: React.FC<Props> = ({ objeto, onEdit, onDelete }) => {
  const iconName = (OBJECT_ICONS[objeto.icono] || 'cube-outline') as any;
  
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.contentWrapper}>
          <View style={styles.iconContainer}>
            <View style={styles.iconInner}>
              <Ionicons name={iconName} size={20} color={theme.colors.secondary} />
            </View>
          </View>
          <View style={styles.content}>
            <Text style={styles.nombre}>{objeto.nombre}</Text>
            <Text style={styles.descripcion} numberOfLines={1}>{objeto.descripcion}</Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            onPress={onDelete} 
            style={[styles.actionButton, { borderColor: theme.colors.error + '20' }]}
            activeOpacity={0.5}
          >
            <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={onEdit} 
            style={[styles.actionButton, { marginLeft: 8 }]}
            activeOpacity={0.5}
          >
            <Ionicons name="create-outline" size={18} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
};
