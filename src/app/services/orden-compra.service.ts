// src/app/services/orden-compra.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  addDoc,
  collection,
  deleteDoc,
  doc,
  query,
  updateDoc,
  collectionData,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { OrdenCompra } from '../models/orden-compra.model';

@Injectable({ providedIn: 'root' })
export class OrdenCompraService {
  private firestore = inject(Firestore);
  private path = 'ordenes-compra';

  getAll(): Observable<OrdenCompra[]> {
    const ref = collection(this.firestore, this.path); // 👈 AngularFire collection
    const q = query(ref); // 👈 AngularFire query
    return collectionData(q, { idField: 'id' }) as Observable<OrdenCompra[]>;
  }

  add(model: OrdenCompra) {
    const ref = collection(this.firestore, this.path);
    return addDoc(ref, model);
  }

  update(id: string, model: OrdenCompra) {
    const ref = doc(this.firestore, `${this.path}/${id}`);
    return updateDoc(ref, { ...model });
  }

  delete(id: string) {
    const ref = doc(this.firestore, `${this.path}/${id}`);
    return deleteDoc(ref);
  }
}
