import { useState, useCallback, useEffect } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { Contenedor } from '../core/types';

export function useContenedores() {
  const db = useSQLiteContext();
  const [contenedores, setContenedores] = useState<Contenedor[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshContenedores = useCallback(async () => {
    try {
      setLoading(true);
      const result = await db.getAllAsync<Contenedor>('SELECT * FROM contenedor ORDER BY id DESC');
      setContenedores(result);
    } catch (error) {
      console.error('Error refresh:', error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  const addContenedor = async (nombre: string, descripcion: string, ubicacion: string) => {
    try {
      await db.runAsync(
        'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
        [nombre, descripcion, ubicacion]
      );
      await refreshContenedores();
      return true;
    } catch (error) {
      return false;
    }
  };

  const deleteContenedor = async (id: number) => {
    try {
      await db.execAsync('PRAGMA foreign_keys = ON;');
      await db.runAsync('DELETE FROM contenedor WHERE id = ?', [id]);
      await refreshContenedores();
      return true;
    } catch (error) {
      return false;
    }
  };

  const updateContenedor = async (id: number, nombre: string, descripcion: string, ubicacion: string) => {
    try {
      await db.runAsync(
        'UPDATE contenedor SET nombre = ?, descripcion = ?, ubicacion = ? WHERE id = ?',
        [nombre, descripcion, ubicacion, id]
      );
      await refreshContenedores();
      return true;
    } catch (error) {
      return false;
    }
  };

  const getContenedorById = useCallback(async (id: number) => {
    try {
       return await db.getFirstAsync<Contenedor>('SELECT * FROM contenedor WHERE id = ?', [id]);
    } catch (error) {
      return null;
    }
  }, [db]);

  useEffect(() => {
    refreshContenedores();
  }, [refreshContenedores]);

  return {
    contenedores,
    loading,
    refreshContenedores,
    addContenedor,
    deleteContenedor,
    updateContenedor,
    getContenedorById
  };
}
