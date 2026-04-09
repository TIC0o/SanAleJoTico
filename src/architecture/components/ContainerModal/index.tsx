import React, { useState, useEffect } from 'react';
import { Modal, View, Text, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { TextField } from '../TextField';
import { CustomButton } from '../CustomButton';
import { theme } from '../../core/theme';
import { Ionicons } from '@expo/vector-icons';
import { Contenedor } from '../../core/types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (nombre: string, descripcion: string, ubicacion: string) => void;
  editingContainer: Contenedor | null;
}

export const ContainerModal: React.FC<Props> = ({ visible, onClose, onSave, editingContainer }) => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ubicacion, setUbicacion] = useState('');

  useEffect(() => {
    if (editingContainer) {
      setNombre(editingContainer.nombre);
      setDescripcion(editingContainer.descripcion);
      setUbicacion(editingContainer.ubicacion);
    } else {
      setNombre('');
      setDescripcion('');
      setUbicacion('');
    }
  }, [editingContainer, visible]);

  const handleSave = () => {
    onSave(nombre, descripcion, ubicacion);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{editingContainer ? 'Editar Contenedor' : 'Nuevo Contenedor'}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
               <Ionicons name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <TextField label="Nombre" value={nombre} onChangeText={setNombre} placeholder="Ej: Herramientas" />
            <TextField label="Ubicación" value={ubicacion} onChangeText={setUbicacion} placeholder="Ej: Garaje" />
            <TextField label="Descripción" value={descripcion} onChangeText={setDescripcion} multiline numberOfLines={3} placeholder="¿Qué guardas aquí?" />
            <CustomButton title="Crear Contenedor" onPress={handleSave} style={{ marginTop: theme.spacing.xl, borderRadius: 8, height: 65, borderWidth: 2, borderColor: theme.colors.primary, backgroundColor: theme.colors.surfaceLight }} variant="secondary" />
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
