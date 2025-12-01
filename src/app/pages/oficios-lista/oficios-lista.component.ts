import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OficiosService } from '../../services/oficios.service';
import { DocumentoOficio } from '../../models/documento-oficio.model';
import { ModalOcComponent } from '../../shared/modal-oc/modal-oc.component';

type ColumnaOrden =
  | 'numero'
  | 'ff'
  | 'meta'
  | 'fechaSolicitud'
  | 'proveedor'
  | 'ocNumero'
  | 'ocFecha';

@Component({
  selector: 'app-oficios-lista',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, ModalOcComponent],
  templateUrl: './oficios-lista.component.html',
})
export class OficiosListaComponent implements OnInit {
  private servicio = inject(OficiosService);

  oficios: DocumentoOficio[] = [];
  cargando = true;

  // 🔍 texto de búsqueda
  busqueda = '';

  // ⬆⬇ estado de ordenamiento
  sortColumn: ColumnaOrden | null = null;
  sortDirection: 'asc' | 'desc' = 'asc';

  ngOnInit(): void {
    this.servicio.getAll().subscribe({
      next: (data) => {
        //console.log('📥 Oficios recibidos desde Firestore:', data);
        // ⬇️ ORDENAR AUTOMÁTICAMENTE DE MAYOR A MENOR POR NÚMERO
        this.oficios = data.sort((a, b) => (b.numero ?? 0) - (a.numero ?? 0));
        this.cargando = false;
      },
      error: (err) => {
        console.error('❌ Error leyendo oficios', err);
        this.cargando = false;
      },
    });
  }

  cargarOficios() {
    this.servicio.getAll().subscribe((data) => (this.oficios = data));
  }

  get oficiosFiltrados(): DocumentoOficio[] {
    let data = [...this.oficios];

    const term = this.busqueda.trim().toLowerCase();
    if (term) {
      data = data.filter((o) => {
        const num = o.numero?.toString() ?? '';
        const prov = o.proveedor?.toLowerCase() ?? '';
        return num.includes(term) || prov.includes(term);
      });
    }

    if (this.sortColumn) {
      const col = this.sortColumn;
      const dir = this.sortDirection;

      data.sort((a: any, b: any) => {
        const av = a[col];
        const bv = b[col];

        if (av == null && bv == null) return 0;
        if (av == null) return 1;
        if (bv == null) return -1;

        if (typeof av === 'number' && typeof bv === 'number') {
          return dir === 'asc' ? av - bv : bv - av;
        }

        const as = String(av).toLowerCase();
        const bs = String(bv).toLowerCase();

        if (as < bs) return dir === 'asc' ? -1 : 1;
        if (as > bs) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return data;
  }

  ordenarPor(col: ColumnaOrden) {
    if (this.sortColumn === col) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = col;
      this.sortDirection = 'asc';
    }
  }

  iconoOrden(col: ColumnaOrden): string {
    if (this.sortColumn !== col) return '';
    return this.sortDirection === 'asc' ? '▲' : '▼';
  }
}
