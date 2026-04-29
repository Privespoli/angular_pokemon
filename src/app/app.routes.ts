import { Routes } from '@angular/router';
import { ListComponent } from './components/list/list.component';
import { InfoComponent } from './components/info/info.component';

export const routes: Routes = [
  { path: '', component: ListComponent }, // Ruta inicial (Lista)
  { path: 'info/:id', component: InfoComponent }, // Ruta detalle
  { path: '**', redirectTo: '' } // Redirección por si escribes mal la URL
];