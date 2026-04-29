import { Routes } from '@angular/router';
import { ListComponent } from './components/list/list.component';
import { InfoComponent } from './components/info/info.component';

export const routes: Routes = [
  { path: '', component: ListComponent },        // Esto carga la lista al inicio
  { path: 'info/:id', component: InfoComponent }, // Esto carga el detalle
  { path: '**', redirectTo: '' }                 // Redirección por seguridad
];