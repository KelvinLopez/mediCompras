export interface DocumentoOficio {
  id?: string;
  numero: number;
  ff: string;
  meta: number;
  fechaSolicitud: string;

  ocNumero?: number | null;
  ocFecha?: string | null;
  proveedor?: string | null;
}
