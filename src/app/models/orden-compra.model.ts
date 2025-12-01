export interface OrdenCompra {
  id?: string; // ID en Firestore

  ff: string;
  meta: number;
  documento: number;
  especifica: string;
  producto: string;
  tip: string;
  cantidad: number;

  ordenCompra?: number;
  fechaOC?: string;
  proveedor?: string;
  precioUnitario?: number;
  precioTotal?: number;
  observacion?: string;
  ingresoAAEE?: string;
  ingresoIDI?: string;

  creadoEn?: string;
  actualizadoEn?: string;
}
