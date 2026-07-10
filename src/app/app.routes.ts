import { Routes } from '@angular/router';

import { Login } from './componentes/login/login';
import { Home } from './componentes/home/home';

import { DashboardComponent } from './componentes/dashboard/dashboard.component'; 
import { authGuard } from './guards/auth-guard';
import { Receita } from './componentes/receita/receita';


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
  
{
  path: 'receita',
  component: Receita,
  canActivate: [authGuard]
},

 { path: '**', redirectTo: 'login' }

];
