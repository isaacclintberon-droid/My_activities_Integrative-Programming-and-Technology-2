import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Portfolio } from './portfolio/portfolio';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  {path: 'login', component: Login},
  {path: 'portfolio', component: Portfolio},
  {path: 'dashboard', component: Dashboard},
  {path: '', redirectTo: 'login', pathMatch: 'full'},
];
