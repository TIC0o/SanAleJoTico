import React from 'react';
import { View, FlatList, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { ObjectCard } from '../../src/architecture/components/ObjectCard';
import { CustomButton } from '../../src/architecture/components/CustomButton';
import { ObjectModal } from '../../src/architecture/components/ObjectModal';
import { ConfirmDialog } from '../../src/architecture/components/ConfirmDialog';
import { EmptyState } from '../../src/architecture/components/EmptyState';
import { DetailHeader } from '../../src/architecture/components/DetailHeader';
import { useContainerDetail } from '../../src/architecture/logic/useContainerDetail';
import { theme } from '../../src/architecture/core/theme';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../../src/architecture/core/styles/detail';

export default function ContainerDetailScreen() {
  const { id } = useLocalSearchParams();
  const idNum = parseInt(id as string);
  
  const {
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
  } = useContainerDetail(idNum);

  if (fetchingContenedor) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: contenedor?.nombre || 'Contenido',
          headerTitleAlign: 'center',
          headerRight: () => (
             <TouchableOpacity 
              onPress={() => setModalVisible(true)} 
              style={{ marginRight: 15 }}
            >
              <Ionicons name="add-circle-outline" size={26} color={theme.colors.primary} />
            </TouchableOpacity>
          )
        }} 
      />

      <DetailHeader contenedor={contenedor} />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pertencias ({objetos.length})</Text>
      </View>

      {objetos.length === 0 && !loading ? (
        <EmptyState 
          icon="pricetags-outline" 
          message="Este lugar está vacío" 
          submessage="Comienza a inventariar tus cosas aquí." 
        />
      ) : (
        <FlatList
          data={objetos}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ObjectCard
              objeto={item}
              onEdit={() => { setEditingObject(item); setModalVisible(true); }}
              onDelete={() => openDeleteConfirm(item.id, item.nombre)}
            />
          )}
        />
      )}

      <View style={[styles.fabContainer, { alignItems: 'flex-end', right: 20, bottom: 30, left: undefined }]}>
        <TouchableOpacity
          onPress={() => { setEditingObject(null); setModalVisible(true); }}
          activeOpacity={0.8}
          style={{
            backgroundColor: theme.colors.secondary,
            width: 70,
            height: 70,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            transform: [{ rotate: '-10deg' }],
            shadowColor: theme.colors.secondary,
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.6,
            shadowRadius: 15,
            elevation: 12,
            borderWidth: 2,
            borderColor: theme.colors.black
          }}
        >
          <View style={{ transform: [{ rotate: '10deg' }] }}>
            <Ionicons name="sparkles" size={32} color={theme.colors.black} />
          </View>
        </TouchableOpacity>
      </View>

      <ObjectModal
        visible={modalVisible}
        editingObject={editingObject}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        visible={confirmVisible}
        title="Eliminar Objeto"
        message={`¿Borrar "${selectedName}" de este contenedor?`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmVisible(false)}
      />
    </View>
  );
}
