import React, { useEffect } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { ContainerCard } from '../src/architecture/components/ContainerCard';
import { CustomButton } from '../src/architecture/components/CustomButton';
import { ContainerModal } from '../src/architecture/components/ContainerModal';
import { ConfirmDialog } from '../src/architecture/components/ConfirmDialog';
import { EmptyState } from '../src/architecture/components/EmptyState';
import { Logo } from '../src/architecture/components/Logo';
import { HomeTitle } from '../src/architecture/components/HomeTitle';
import { useHomeLogic } from '../src/architecture/logic/useHomeLogic';
import { theme } from '../src/architecture/core/theme';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../src/architecture/core/styles/home';

export default function HomeScreen() {
  const {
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
  } = useHomeLogic();

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => <Logo />,
      headerRight: () => null, 
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <HomeTitle />

      {loading ? (
        <View style={styles.emptyContainer}>
          <Text style={{color: theme.colors.primary}}>Cargando inventario...</Text>
        </View>
      ) : contenedores.length === 0 ? (
        <EmptyState 
          icon="archive-outline" 
          message="Tu inventario está vacío" 
          submessage="Comienza por crear un contenedor para tus pertenencias." 
        />
      ) : (
        <FlatList
          data={contenedores}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ContainerCard
              contenedor={item}
              onPress={() => router.push(`/container/${item.id}`)}
              onEdit={() => { setEditingContainer(item); setModalVisible(true); }}
              onDelete={() => openDeleteConfirm(item.id, item.nombre)}
            />
          )}
        />
      )}

      <View style={[styles.fabContainer, { alignItems: 'flex-end', right: 20, bottom: 30, left: undefined }]}>
        <TouchableOpacity
          onPress={() => { setEditingContainer(null); setModalVisible(true); }}
          activeOpacity={0.8}
          style={{
            backgroundColor: theme.colors.primary,
            width: 70,
            height: 70,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            transform: [{ rotate: '10deg' }],
            shadowColor: theme.colors.primary,
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.6,
            shadowRadius: 15,
            elevation: 12,
            borderWidth: 2,
            borderColor: theme.colors.black
          }}
        >
          <View style={{ transform: [{ rotate: '-10deg' }] }}>
            <Ionicons name="duplicate" size={32} color={theme.colors.black} />
          </View>
        </TouchableOpacity>
      </View>

      <ContainerModal
        visible={modalVisible}
        editingContainer={editingContainer}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        visible={confirmVisible}
        title="Eliminar Contenedor"
        message={`¿Estás seguro de que quieres borrar "${selectedName}"? Esta acción no se puede deshacer.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmVisible(false)}
      />
    </View>
  );
}
