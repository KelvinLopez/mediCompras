import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OficiosService } from '../../services/oficios.service';
import { DocumentoOficio } from '../../models/documento-oficio.model';

@Component({
  selector: 'app-modal-oc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modal-oc.component.html',
})
export class ModalOcComponent {
  private fb = inject(FormBuilder);
  private servicio = inject(OficiosService);

  @Output() updated = new EventEmitter<void>();

  visible = false;
  oficioActual: DocumentoOficio | null = null;

  // FF permitidos
  ffOptions = ['DT', 'RDR', 'RO'];

  form = this.fb.group({
    numero: [null as number | null, [Validators.required]],
    ff: ['', [Validators.required]],
    meta: [null as number | null, [Validators.required]],
    fechaSolicitud: [''], // 👈 nuevo campo
    proveedor: [''],
    ocNumero: [null as number | null],
    ocFecha: [''],
  });

  // abrir modal con datos del oficio
  abrir(oficio: DocumentoOficio) {
    this.oficioActual = oficio;
    this.visible = true;

    this.form.patchValue({
      numero: oficio.numero ?? null,
      ff: oficio.ff ?? '',
      meta: oficio.meta ?? null,
      fechaSolicitud: (oficio.fechaSolicitud as any) ?? '', // 👈
      proveedor: oficio.proveedor ?? '',
      ocNumero: oficio.ocNumero ?? null,
      ocFecha: (oficio.ocFecha as any) ?? '',
    });
  }

  cerrar() {
    this.visible = false;
  }

  async guardar() {
    if (!this.oficioActual?.id) {
      alert('No se encontró el ID del oficio.');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;

    const payload: Partial<DocumentoOficio> = {
      numero: v.numero ?? undefined,
      ff: v.ff ?? undefined,
      meta: v.meta ?? undefined,
      fechaSolicitud: v.fechaSolicitud || undefined, // 👈 nuevo
      proveedor: v.proveedor?.trim() || undefined,
      ocNumero: v.ocNumero ?? undefined,
      ocFecha: v.ocFecha || undefined,
    };

    try {
      await this.servicio.update(this.oficioActual.id, payload);
      console.log('✅ Oficio actualizado:', payload);
      this.updated.emit();
      this.cerrar();
    } catch (e) {
      console.error('❌ Error actualizando oficio', e);
      alert('Ocurrió un error al actualizar el oficio. Revisa la consola.');
    }
  }
}
