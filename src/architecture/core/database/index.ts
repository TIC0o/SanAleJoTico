import * as SQLite from 'expo-sqlite';

export async function migrateDbIfNeeded(db: SQLite.SQLiteDatabase) {
  const DATABASE_VERSION = 1;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS contenedor (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        ubicacion TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS objeto (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        icono TEXT DEFAULT 'cube',
        id_contenedor INTEGER NOT NULL,
        FOREIGN KEY (id_contenedor) REFERENCES contenedor(id) ON DELETE CASCADE
    );
  `);

  try {
    await db.execAsync("ALTER TABLE objeto ADD COLUMN icono TEXT DEFAULT 'cube';");
  } catch (e) {
  }

  console.log('Database migrated successfully');

  const countResult = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM contenedor');
  if (countResult && countResult.count === 0) {
    console.log('Seeding premium database...');
    const res1 = await db.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      ['Tesoro Tecnológico', 'Dispositivos de alto rendimiento y accesorios', 'Oficina Premium - Cajón 1']
    );
    const id1 = res1.lastInsertRowId;
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['MacBook Pro M3 Max', '14 pulgadas, Space Black, 36GB RAM', 'laptop', id1]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Cámara Leica Q3', 'Mirrorless full-frame, lente Summilux 28mm', 'camera', id1]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Audífonos Sony WH-1000XM5', 'Cancelación de ruido activa, color plata', 'medical', id1]);

    const res2 = await db.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      ['Colección de Alta Relojería', 'Piezas de colección y mantenimiento', 'Caja Fuerte Principal']
    );
    const id2 = res2.lastInsertRowId;
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Rolex Submariner', 'Modelo Date, Acero Oystersteel', 'watch', id2]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Omega Speedmaster', 'Moonwatch Professional', 'watch', id2]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Kit de limpieza Suizo', 'Herramientas de precisión para relojes', 'tool', id2]);

    const res3 = await db.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      ['Bóveda de Entretenimiento', 'Consolas, juegos y hardware gaming', 'Sala de Cine en Casa']
    );
    const id3 = res3.lastInsertRowId;
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Nintendo Switch OLED', 'Edición The Legend of Zelda: Tears of the Kingdom', 'gamepad', id3]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Controlador DualSense Elite', 'Mando profesional inalámbrico personalizable', 'gamepad', id3]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Batería Externa Anker', 'PowerCore 24K, 140W de salida rápida', 'battery', id3]);
    const res4 = await db.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      ['Estudio Creativo', 'Instrumentos musicales y equipo de grabación', 'Ático Insonorizado']
    );
    const id4 = res4.lastInsertRowId;
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Micrófono Shure SM7B', 'Micrófono dinámico para podcast y voces', 'mic', id4]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Guitarra Fender Stratocaster', 'Color Sunburst, año 1998, impecable', 'musical-notes', id4]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Interfaz Universal Audio Apollo', 'Procesamiento QUAD Core, Thunderbolt', 'radio', id4]);

    const res5 = await db.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      ['Expedición Alpina', 'Equipamiento técnico para alta montaña', 'Garaje de Aventuras']
    );
    const id5 = res5.lastInsertRowId;
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Botas La Sportiva', 'Modelo Nepal Cube GTX, talla 43', 'snow', id5]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Mochila Osprey Aether 65', 'Color azul profundo, cubre mochilas incluido', 'bag', id5]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Brújula Suunto MC-2', 'Espejo de avistamiento y clinómetro', 'compass', id5]);
    await db.runAsync('INSERT INTO objeto (nombre, descripcion, icono, id_contenedor) VALUES (?, ?, ?, ?)', ['Lentes Oakley Snow', 'Protección UV polarizada, cristales Prizm', 'glasses', id5]);
    
    console.log('Premium Seeding completed with 5 containers.');
  }
}
