import { Routes } from '@angular/router';
import { TablaPersonas } from './components/tabla-personas/tabla-personas';
import { FormularioPersona } from './components/formulario-persona/formulario-persona';

export const routes: Routes = [
  { path: 'tabla', component: TablaPersonas },
  { path: 'formulario', component: FormularioPersona },
  { path: '', redirectTo: 'tabla', pathMatch: 'full' }
];
