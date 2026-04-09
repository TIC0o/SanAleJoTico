import { useSQLiteContext } from 'expo-sqlite';

export function useDatabase() {
  const db = useSQLiteContext();

  const wipeDatabase = async () => {
    try {
      await db.execAsync('DELETE FROM objeto; DELETE FROM contenedor;');
      return true;
    } catch (error) {
      console.error('Error wiping database:', error);
      return false;
    }
  };

  return { wipeDatabase };
}
