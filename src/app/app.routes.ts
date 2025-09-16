import { Routes } from '@angular/router';
import { CsrComponent } from './pages/csr/csr.component';
import { BlankComponent } from './pages/blank/blank.component';

export const routes: Routes = [
  { path: '', redirectTo: '/csr', pathMatch: 'full' },
  { path: 'csr', component: CsrComponent },
  { path: 'blank', component: BlankComponent },
  { path: '**', redirectTo: '/csr' }
];