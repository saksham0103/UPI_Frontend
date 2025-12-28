import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RoleGuard } from './guards/role-guard';
import { AdminDashboard } from './dashboard/admin-dashboard/admin-dashboard';
import { UserDashboard } from './dashboard/user-dashboard/user-dashboard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_ADMIN' }
  },

  {
    path: 'user',
    component: UserDashboard,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_USER' }
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
