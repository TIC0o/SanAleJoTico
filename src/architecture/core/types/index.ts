export interface Contenedor {
  id: number;
  nombre: string;
  descripcion: string;
  ubicacion: string;
}

export interface Objeto {
  id: number;
  nombre: string;
  descripcion: string;
  icono: string;
  id_contenedor: number;
}
