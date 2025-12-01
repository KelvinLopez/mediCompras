export interface Movimientos {
  id?: string;
  ocNumero?: number;
  ocFecha?: string;
  proveedor?: string;
  precioUnitario?: number;
  precioTotal?: number; // qty * precioUnitario
  observacion?: string;
  ingresoAAEE?: string;
  ingresoIDI?: string;
}
