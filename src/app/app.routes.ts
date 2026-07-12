import { Routes } from '@angular/router';

import { Login } from './componentes/login/login';
import { Home } from './componentes/home/home';
import { DashboardComponent } from './componentes/dashboard/dashboard.component';
import { Receita } from './componentes/receita/receita';
import { Despesa } from './componentes/despesa/despesa';
import { Meta } from './componentes/meta/meta';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'receita',
    component: Receita,
    canActivate: [authGuard]
  },

  {
    path: 'despesa',
    component: Despesa,
    canActivate: [authGuard]
  },

  {
    path: 'meta',
    component: Meta,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];