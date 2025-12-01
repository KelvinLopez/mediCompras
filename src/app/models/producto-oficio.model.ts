export interface ProductoOficio {
  id?: string;
  producto: string; // nombre del medicamento
  tip: 'I' | 'M';
  cantidad: number;
  especifica: string; // la específica va aquí, ligada al medicamento
  precioUnitario?: number; // 👈 nuevo
  precioTotal?: number; // 👈 nuevo (cantidad * precioUnitario)

  // 👇 Nuevos campos
  fechaIngresoAaee?: string; // 'YYYY-MM-DD'
  fechaIngresoIdi?: string; // 'YYYY-MM-DD'
}
