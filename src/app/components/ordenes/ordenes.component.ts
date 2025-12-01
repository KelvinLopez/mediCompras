import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { OrdenCompraService } from '../../services/orden-compra.service';
import { OrdenCompra } from '../../models/orden-compra.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-ordenes',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="border rounded p-4">
      <div class="flex justify-between items-center mb-4">
        <div>
          <h2 class="text-lg font-semibold">Órdenes de compra</h2>
          <p class="text-xs text-gray-600">
            Usuario: {{ username || 'desconocido' }}
          </p>
        </div>
        <button class="border px-3 py-1 rounded text-sm" (click)="salir()">
          Cerrar sesión
        </button>
      </div>

      <p class="mb-2 text-sm">Registros en Firestore: {{ ordenes.length }}</p>

      <!-- FORMULARIO MUY SIMPLE -->
      <form [formGroup]="form" (ngSubmit)="guardar()" class="mb-4 grid gap-2">
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <div>
            <label class="text-xs font-medium">FF</label>
            <select
              class="border rounded w-full px-2 py-1"
              formControlName="ff"
            >
              <option value="">Seleccione...</option>
              <option *ngFor="let opcion of ffOpciones" [value]="opcion">
                {{ opcion }}
              </option>
            </select>
          </div>
          <div>
            <label class="text-xs font-medium">META</label>
            <input
              type="number"
              class="border rounded w-full px-2 py-1"
              formControlName="meta"
            />
          </div>
          <div>
            <label class="text-xs font-medium">Documento</label>
            <input
              type="number"
              class="border rounded w-full px-2 py-1"
              formControlName="documento"
            />
          </div>
          <div>
            <label class="text-xs font-medium">Cantidad</label>
            <input
              type="number"
              class="border rounded w-full px-2 py-1"
              formControlName="cantidad"
            />
          </div>
        </div>

        <div>
          <label class="text-xs font-medium">Producto</label>
          <input
            class="border rounded w-full px-2 py-1"
            formControlName="producto"
          />
        </div>

        <button
          class="bg-green-600 text-white px-4 py-1 rounded text-sm mt-1"
          [disabled]="form.invalid || loading"
        >
          {{ editandoId ? 'Actualizar' : 'Guardar' }}
        </button>

        <button
          *ngIf="editandoId"
          type="button"
          class="border px-3 py-1 rounded text-sm mt-1 ml-2"
          (click)="cancelarEdicion()"
        >
          Cancelar edición
        </button>
      </form>

      <!-- TABLA SIMPLE -->
      <table class="w-full border text-xs sm:text-sm">
        <thead class="bg-slate-100">
          <tr>
            <th class="border px-2 py-1">Doc</th>
            <th class="border px-2 py-1">Producto</th>
            <th class="border px-2 py-1">Cant.</th>
            <th class="border px-2 py-1">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let oc of ordenes">
            <td class="border px-2 py-1">{{ oc.documento }}</td>
            <td class="border px-2 py-1">{{ oc.producto }}</td>
            <td class="border px-2 py-1 text-right">{{ oc.cantidad }}</td>
            <td class="border px-2 py-1 text-center space-x-1">
              <button class="text-blue-700 underline" (click)="editar(oc)">
                Editar
              </button>
              <button class="text-red-700 underline" (click)="eliminar(oc)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class OrdenesComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private servicio = inject(OrdenCompraService);
  private fb = inject(FormBuilder);

  username = this.auth.currentUser;
  ordenes: OrdenCompra[] = [];
  loading = false;
  editandoId: string | null = null;

  ffOpciones = ['DT', 'RDR', 'RO']; // 👈 AQUÍ

  form = this.fb.group({
    ff: ['', Validators.required],
    meta: [null as number | null, Validators.required],
    documento: [null as number | null, Validators.required],
    cantidad: [null as number | null, [Validators.required, Validators.min(1)]],
    producto: ['', Validators.required],
  });

  ngOnInit(): void {
    this.servicio.getAll().subscribe({
      next: (data) => {
        this.ordenes = data;
      },
      error: (err) => {
        console.error('Error leyendo Firestore', err);
      },
    });
  }

  salir() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  cancelarEdicion() {
    this.editandoId = null;
    this.form.reset();
  }

  async guardar() {
    console.log('GUARDAR PRESIONADO'); //👈 Agrega esto

    if (this.form.invalid) {
      console.log('FORMULARIO INVALIDO:', this.form.value); //👈 y esto
      return;
    }
    this.loading = true;

    const value = this.form.value as unknown as OrdenCompra;

    value.precioTotal =
      value.cantidad && value.precioUnitario
        ? value.cantidad * value.precioUnitario
        : 0;

    try {
      if (this.editandoId) {
        await this.servicio.update(this.editandoId, value);
      } else {
        await this.servicio.add(value);
      }
      this.cancelarEdicion();
    } catch (e) {
      console.error('Error guardando orden', e);
    } finally {
      this.loading = false;
    }
  }

  editar(oc: OrdenCompra) {
    if (!oc.id) return;
    this.editandoId = oc.id;
    this.form.patchValue({
      ff: oc.ff,
      meta: oc.meta,
      documento: oc.documento,
      cantidad: oc.cantidad,
      producto: oc.producto,
    });
  }

  async eliminar(oc: OrdenCompra) {
    if (!oc.id) return;
    if (!confirm('¿Eliminar esta orden?')) return;

    try {
      await this.servicio.delete(oc.id);
      if (this.editandoId === oc.id) this.cancelarEdicion();
    } catch (e) {
      console.error('Error eliminando orden', e);
    }
  }
}
