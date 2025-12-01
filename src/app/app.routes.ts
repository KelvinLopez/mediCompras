import { Routes } from '@angular/router';
import { OficiosListaComponent } from './pages/oficios-lista/oficios-lista.component';
import { OficioRegistroComponent } from './pages/oficio-registro/oficio-registro.component';
import { OficioProductosComponent } from './pages/oficio-productos/oficio-productos.component';

export const routes: Routes = [
  { path: 'oficios', component: OficiosListaComponent },
  { path: 'registrar-oficio', component: OficioRegistroComponent },
  { path: 'oficios/:id/productos', component: OficioProductosComponent },

  { path: '', pathMatch: 'full', redirectTo: 'oficios' },
  { path: '**', redirectTo: 'oficios' },
];
