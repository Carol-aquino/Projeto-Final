import { Routes } from '@angular/router';

import { Login } from './componentes/login/login';
import { Home } from './componentes/home/home';
// 1. Alterado aqui de { Dashboard } para { DashboardComponent }
import { DashboardComponent } from './componentes/dashboard/dashboard.component'; 
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    // 2. Alterado aqui também
    component: DashboardComponent, 
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: 'login' }
];