import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  updateDoc,
  getDoc,
} from '@angular/fire/firestore';
import { from, map, Observable } from 'rxjs';
import { DocumentoOficio } from '../models/documento-oficio.model';

@Injectable({ providedIn: 'root' })
export class OficiosService {
  private firestore = inject(Firestore);
  private path = 'documentos-oficio';

  getAll(): Observable<DocumentoOficio[]> {
    const colRef = collection(this.firestore, this.path);
    const q = query(colRef);

    return from(getDocs(q)).pipe(
      map((snap) =>
        snap.docs.map((d) => {
          const data = d.data() as DocumentoOficio;
          return { ...data, id: d.id };
        })
      )
    );
  }

  add(model: DocumentoOficio) {
    const id = String(model.numero); // 1212, 2058, etc.
    const ref = doc(this.firestore, `${this.path}/${id}`);
    return setDoc(ref, model);
  }

  // 👇 lo usamos en la pantalla de productos para leer cabecera
  getById(id: string): Observable<DocumentoOficio | null> {
    const ref = doc(this.firestore, `${this.path}/${id}`);
    return from(getDoc(ref)).pipe(
      map((snap) =>
        snap.exists()
          ? { id: snap.id, ...(snap.data() as DocumentoOficio) }
          : null
      )
    );
  }

  // 👇 ESTE ES EL QUE TE FALTA
  update(id: string, data: Partial<DocumentoOficio>) {
    const ref = doc(this.firestore, `${this.path}/${id}`);
    return updateDoc(ref, data as any);
  }
}
