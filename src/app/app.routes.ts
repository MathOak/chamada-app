import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { CheckinComponent } from './components/checkin/checkin';
import { AdminComponent } from './components/admin/admin';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { alunoGuard } from './guards/aluno.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'checkin',
    component: CheckinComponent,
    canActivate: [authGuard, alunoGuard]
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
