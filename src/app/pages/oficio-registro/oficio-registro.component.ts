import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OficiosService } from '../../services/oficios.service';
import { CommonModule } from '@angular/common';
import { DocumentoOficio } from '../../models/documento-oficio.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-oficio-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './oficio-registro.component.html',
})
export class OficioRegistroComponent {
  private fb = inject(FormBuilder);
  private servicio = inject(OficiosService);

  private router = inject(Router);

  formulario = this.fb.group({
    numero: ['', Validators.required],
    ff: ['', Validators.required],
    meta: ['', Validators.required],
    fechaSolicitud: ['', Validators.required],
  });

  guardar() {
    if (this.formulario.invalid) return;

    const v = this.formulario.value;

    const payload: DocumentoOficio = {
      numero: Number(v.numero),
      ff: v.ff as 'DT' | 'RDR' | 'RO',
      meta: Number(v.meta),
      fechaSolicitud: v.fechaSolicitud!,
    };

    this.servicio.add(payload).then(() => {
      alert('📌 Oficio registrado correctamente');
      this.formulario.reset();
      this.router.navigate(['/oficios', payload.numero, 'productos']);
    });
  }
}
