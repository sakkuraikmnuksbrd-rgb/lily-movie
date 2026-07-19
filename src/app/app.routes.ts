import { Routes } from '@angular/router';
import { LegacyHomeComponent } from './legacy-home/legacy-home.component';
import { ModernHomeComponent } from './modern-home/modern-home.component';

export const routes: Routes = [
  { path: '', component: LegacyHomeComponent },
  { path: 'new', component: ModernHomeComponent },
  { path: '**', redirectTo: '' },
];
