import React, { useState, useEffect } from 'react';
import { Modal, View, Text, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { TextField } from '../TextField';
import { CustomButton } from '../CustomButton';
import { IconPicker } from '../IconPicker';
import { theme } from '../../core/theme';
import { Ionicons } from '@expo/vector-icons';
import { Objeto } from '../../core/types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (nombre: string, descripcion: string, icono: string) => void;
  editingObject: Objeto | null;
}

export const ObjectModal: React.FC<Props> = ({ visible, onClose, onSave, editingObject }) => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [icono, setIcono] = useState('cube');

  useEffect(() => {
    if (editingObject) {
      setNombre(editingObject.nombre);
      setDescripcion(editingObject.descripcion);
      setIcono(editingObject.icono || 'cube');
    } else {
      setNombre('');
      setDescripcion('');
      setIcono('cube');
    }
  }, [editingObject, visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{editingObject ? 'Editar Objeto' : 'Nuevo Objeto'}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            <TextField label="¿Qué es?" placeholder="Ej: Cable HDMI" value={nombre} onChangeText={setNombre} />
            <TextField label="Detalles" placeholder="Ej: 2 metros, negro" value={descripcion} onChangeText={setDescripcion} multiline />
            <CustomButton title="Guardar Objeto" onPress={() => onSave(nombre, descripcion, icono)} variant="primary" style={{ marginTop: theme.spacing.xl, borderRadius: 12, height: 60 }} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.7)' },
  content: { backgroundColor: theme.colors.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '90%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { color: theme.colors.text, fontSize: 20, fontWeight: 'bold' },
});
