import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { CustomButton } from '../CustomButton';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../core/theme';
import { styles } from './styles';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  variant?: 'danger' | 'primary' | 'warning';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<Props> = ({ 
  visible, 
  title, 
  message, 
  confirmLabel = "Confirmar", 
  iconName = "trash-outline",
  iconColor,
  variant = 'danger',
  onConfirm, 
  onCancel 
}) => {
  const finalIconColor = iconColor || (variant === 'danger' ? theme.colors.error : theme.colors.primary);
  
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={[styles.iconContainer, { borderColor: finalIconColor }]}>
            <Ionicons name={iconName} size={40} color={finalIconColor} />
          </View>
          
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          <View style={styles.actions}>
            <CustomButton 
              title={confirmLabel} 
              onPress={onConfirm} 
              style={variant === 'danger' ? { backgroundColor: theme.colors.error } : {}} 
            />
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Regresar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
