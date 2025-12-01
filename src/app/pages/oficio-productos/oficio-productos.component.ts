import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductosOficioService } from '../../services/productos-oficio.service';
import { ProductoOficio } from '../../models/producto-oficio.model';

@Component({
  selector: 'app-oficio-productos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './oficio-productos.component.html',
})
export class OficioProductosComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private servicio = inject(ProductosOficioService);

  oficioId = '';
  productos: ProductoOficio[] = [];
  cargando = true;

  mostrarModalAgregar = false;

  // 👉 suma de todos los totales
  get totalGeneral(): number {
    return this.productos.reduce((acc, p) => acc + (p.precioTotal ?? 0), 0);
  }

  // 👉 catálogo base para autocomplete de medicamentos
  catalogoMedicamentos: string[] = [
    'TAMSULOSINA CLORHIDRATO 400 µg (0.4 mg) TABLETA LIBERACIÓN PROLONGADA',
    'CLORANFENICOL 500 mg TABLETA',
    'LEVOTIROXINA SÓDICA 50 µg (0.05 mg) TABLETA',
    'PARACETAMOL 500 mg TABLETA',
    'IBUPROFENO 400 mg TABLETA',
  ];

  sugerencias: string[] = [];
  mostrarSugerencias = false;

  // 👉 Específicas (combo)
  especificas = ['2.3.1.8.1.2', '2.3.1.8.1.99', '2.3.1.8.2.1'];

  form = this.fb.group({
    producto: ['', Validators.required],
    tip: ['M' as 'I' | 'M', Validators.required],
    cantidad: [null as number | null, [Validators.required, Validators.min(1)]],
    especifica: ['', Validators.required],
    precioUnitario: [
      null as number | null,
      [Validators.required, Validators.min(0)],
    ],
  });

  ngOnInit(): void {
    // 1) leer ID del oficio desde la URL
    this.oficioId = this.route.snapshot.paramMap.get('id') ?? '';
    console.log('oficioId leído de la URL:', this.oficioId);

    if (!this.oficioId) {
      alert('No se encontró el ID del oficio en la URL');
      this.cargando = false;
      return;
    }

    // 2) cargar productos
    this.cargarProductos();

    // 3) autocomplete de producto
    this.form.get('producto')?.valueChanges.subscribe((valor) => {
      const texto = (valor || '').toString().trim().toLowerCase();

      if (!texto) {
        this.sugerencias = [];
        this.mostrarSugerencias = false;
        return;
      }

      this.sugerencias = this.catalogoMedicamentos.filter((m) =>
        m.toLowerCase().includes(texto)
      );

      this.mostrarSugerencias = this.sugerencias.length > 0;
    });
  }

  // 🔄 Cargar productos desde Firestore
  private cargarProductos() {
    this.cargando = true;
    this.servicio.getAll(this.oficioId).subscribe({
      next: (data) => {
        console.log('Productos leídos de Firestore:', data);
        this.productos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error leyendo productos del oficio', err);
        this.cargando = false;
      },
    });
  }

  // 🧠 elegir sugerencia en el autocomplete
  elegirSugerencia(nombre: string) {
    this.form.patchValue({ producto: nombre });
    this.mostrarSugerencias = false;
  }

  // 🔎 ocultar sugerencias al salir del input
  onBlurProducto() {
    setTimeout(() => {
      this.mostrarSugerencias = false;
    }, 200);
  }

  // ➕ abrir modal para agregar producto
  abrirModalAgregar() {
    this.form.reset({
      producto: '',
      tip: 'M',
      cantidad: null,
      especifica: '',
      precioUnitario: null,
    });

    this.mostrarSugerencias = false;
    this.mostrarModalAgregar = true;
  }

  // ❌ cerrar modal sin guardar
  cerrarModalAgregar() {
    this.mostrarModalAgregar = false;
  }

  // 💾 guardar un producto nuevo
  async guardar() {
    console.log('✔ intentar guardar producto, form value:', this.form.value);

    if (!this.oficioId) {
      alert('No se encontró el oficio. Revisa la URL.');
      return;
    }

    if (this.form.invalid) {
      console.log('❌ Formulario inválido');
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;

    const cantidad = Number(v.cantidad);
    const precioUnitario = Number(v.precioUnitario);
    const precioTotal = isFinite(cantidad * precioUnitario)
      ? cantidad * precioUnitario
      : 0;

    const payload: ProductoOficio = {
      producto: v.producto!,
      tip: v.tip as 'I' | 'M',
      cantidad,
      especifica: v.especifica!,
      precioUnitario,
      precioTotal,
    };

    console.log('Payload a guardar:', payload);

    try {
      await this.servicio.add(this.oficioId, payload);
      console.log('✅ Producto guardado correctamente');

      // 🔁 refrescar la tabla
      this.cargarProductos();

      // reset y cerrar modal
      this.form.reset({ tip: 'M' });
      this.mostrarModalAgregar = false;
    } catch (e) {
      console.error('❌ Error guardando producto', e);
      alert('Ocurrió un error guardando el producto. Revisa la consola.');
    }
  }

  // 📅 cambiar fecha de ingreso a AAEE para una fila
  async onFechaAaeeChange(p: ProductoOficio, event: Event) {
    const valor = (event.target as HTMLInputElement).value || null;
    if (!this.oficioId || !p.id) return;

    try {
      await this.servicio.updateFechas(this.oficioId, p.id, {
        fechaIngresoAaee: valor,
      });
      console.log('✔ Fecha AAEE actualizada', valor);
    } catch (e) {
      console.error('❌ Error actualizando fecha AAEE', e);
    }
  }

  // 📅 cambiar fecha de ingreso a IDI para una fila
  async onFechaIdiChange(p: ProductoOficio, event: Event) {
    const valor = (event.target as HTMLInputElement).value || null;
    if (!this.oficioId || !p.id) return;

    try {
      await this.servicio.updateFechas(this.oficioId, p.id, {
        fechaIngresoIdi: valor,
      });
      console.log('✔ Fecha IDI actualizada', valor);
    } catch (e) {
      console.error('❌ Error actualizando fecha IDI', e);
    }
  }
}
