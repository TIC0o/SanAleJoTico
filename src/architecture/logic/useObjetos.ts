import { useState, useCallback, useEffect } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { Objeto } from '../core/types';

export function useObjetos(id_contenedor: number) {
  const db = useSQLiteContext();
  const [objetos, setObjetos] = useState<Objeto[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshObjetos = useCallback(async () => {
    try {
      setLoading(true);
      const result = await db.getAllAsync<Objeto>('SELECT * FROM objeto WHERE id_contenedor = ? ORDER BY id DESC', [id_contenedor]);
      setObjetos(result);
    } catch (error) {
      console.error('Error refresh objects:', error);
    } finally {
      setLoading(false);
    }
  }, [db, id_contenedor]);

  const addObjeto = async (nombre: string, descripcion: string, icono: string) => {
    try {
      await db.runAsync(
        'INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)',
        [nombre, descripcion, icono, id_contenedor]
      );
      await refreshObjetos();
      return true;
    } catch (error) {
      return false;
    }
  };

  const deleteObjeto = async (id: number) => {
    try {
      await db.runAsync('DELETE FROM objeto WHERE id = ?', [id]);
      await refreshObjetos();
      return true;
    } catch (error) {
      return false;
    }
  };

  const updateObjeto = async (id: number, nombre: string, descripcion: string, icono: string) => {
    try {
      await db.runAsync(
        'UPDATE objeto SET nombre = ?, descripcion = ?, icono = ? WHERE id = ?',
        [nombre, descripcion, icono, id]
      );
      await refreshObjetos();
      return true;
    } catch (error) {
      return false;
    }
  };

  useEffect(() => {
    refreshObjetos();
  }, [refreshObjetos]);

  return {
    objetos,
    loading,
    refreshObjetos,
    addObjeto,
    deleteObjeto,
    updateObjeto,
  };
}
