import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useContenedores } from './useContenedores';
import { useObjetos } from './useObjetos';
import { Contenedor, Objeto } from '../core/types';

export function useContainerDetail(idNum: number) {
  const router = useRouter();
  const { getContenedorById } = useContenedores();
  const { objetos, loading, addObjeto, deleteObjeto, updateObjeto } = useObjetos(idNum);
  
  const [contenedor, setContenedor] = useState<Contenedor | null>(null);
  const [fetchingContenedor, setFetchingContenedor] = useState(true);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingObject, setEditingObject] = useState<Objeto | null>(null);
  
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedName, setSelectedName] = useState('');

  useEffect(() => {
    loadContenedor();
  }, [idNum]);

  const loadContenedor = async () => {
    setFetchingContenedor(true);
    const data = await getContenedorById(idNum);
    if (data) setContenedor(data);
    else router.back();
    setFetchingContenedor(false);
  };

  const handleSave = async (nombre: string, descripcion: string, icono: string) => {
    if (editingObject) {
      await updateObjeto(editingObject.id, nombre, descripcion, icono);
    } else {
      await addObjeto(nombre, descripcion, icono);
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
      await deleteObjeto(selectedId);
      setConfirmVisible(false);
      setSelectedId(null);
    }
  };

  return {
    contenedor,
    fetchingContenedor,
    objetos,
    loading,
    modalVisible,
    setModalVisible,
    editingObject,
    setEditingObject,
    confirmVisible,
    setConfirmVisible,
    selectedName,
    handleSave,
    openDeleteConfirm,
    handleConfirmDelete
  };
}
