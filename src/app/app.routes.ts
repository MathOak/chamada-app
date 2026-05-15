import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { CheckinComponent } from './components/checkin/checkin';
import { AdminComponent } from './components/admin/admin';

export const routes: Routes = [
  {
    path: '/login',
    component: LoginComponent
  },
  {
    path: '/checkin',
    component: CheckinComponent
  },
  {
    path: '/admin',
    component: AdminComponent
  },
];
