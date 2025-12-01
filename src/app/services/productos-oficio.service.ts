import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  getDocs,
  query,
  doc,
  updateDoc,
} from '@angular/fire/firestore';
import { from, map, Observable } from 'rxjs';
import { ProductoOficio } from '../models/producto-oficio.model';

@Injectable({ providedIn: 'root' })
export class ProductosOficioService {
  private firestore = inject(Firestore);

  private colRef(oficioId: string) {
    return collection(
      this.firestore,
      `documentos-oficio/${oficioId}/productos`
    );
  }

  getAll(oficioId: string): Observable<ProductoOficio[]> {
    const ref = this.colRef(oficioId);
    const q = query(ref);

    return from(getDocs(q)).pipe(
      map((snap) =>
        snap.docs.map((d) => {
          const data = d.data() as ProductoOficio;
          return {
            ...data,
            id: d.id, // 👈 siempre viene con id cuando leemos de Firestore
          } as ProductoOficio;
        })
      )
    );
  }

  add(oficioId: string, model: ProductoOficio) {
    const ref = this.colRef(oficioId);
    return addDoc(ref, model);
  }
  // 👇 NUEVO: actualizar solo fechas de AAEE / IDI
  updateFechas(
    oficioId: string,
    productoId: string,
    cambios: {
      fechaIngresoAaee?: string | null;
      fechaIngresoIdi?: string | null;
    }
  ) {
    const colRef = collection(
      this.firestore,
      `documentos-oficio/${oficioId}/productos`
    );
    const docRef = doc(colRef, productoId);

    const payload: any = {};
    if (cambios.fechaIngresoAaee !== undefined) {
      payload.fechaIngresoAaee = cambios.fechaIngresoAaee || null;
    }
    if (cambios.fechaIngresoIdi !== undefined) {
      payload.fechaIngresoIdi = cambios.fechaIngresoIdi || null;
    }

    return updateDoc(docRef, payload);
  }
}
