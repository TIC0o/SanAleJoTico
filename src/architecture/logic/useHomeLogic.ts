import { useState, useEffect } from 'react';
import { useRouter, useNavigation } from 'expo-router';
import { useContenedores } from './useContenedores';
import { Contenedor } from '../core/types';

export function useHomeLogic() {
  const router = useRouter();
  const navigation = useNavigation();
  const { contenedores, loading, addContenedor, deleteContenedor, updateContenedor } = useContenedores();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingContainer, setEditingContainer] = useState<Contenedor | null>(null);
  
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedName, setSelectedName] = useState('');

  const handleSave = async (nombre: string, descripcion: string, ubicacion: string) => {
    if (editingContainer) {
      await updateContenedor(editingContainer.id, nombre, descripcion, ubicacion);
    } else {
      await addContenedor(nombre, descripcion, ubicacion);
    }
    setModalVisible(false);
  };

  const openDeleteConfirm = (id: number, name: string) => {
    setSelectedId(id);
    setSelectedName(name);
    setConfirmVisible(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedId) {
      await deleteContenedor(selectedId);
      setConfirmVisible(false);
      setSelectedId(null);
    }
  };

  return {
    router,
    navigation,
    contenedores,
    loading,
    modalVisible,
    setModalVisible,
    editingContainer,
    setEditingContainer,
    confirmVisible,
    setConfirmVisible,
    selectedName,
    handleSave,
    openDeleteConfirm,
    handleConfirmDelete,
  };
}
