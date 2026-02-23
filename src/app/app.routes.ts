import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ReporteComponent } from './components/reporte/reporte';

export const routes: Routes = [
  // Redirige automáticamente a la pantalla de login apenas entras a la app
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'reporte', component: ReporteComponent }
];
