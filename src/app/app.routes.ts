import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RoleGuard } from './guards/role-guard';
import { AdminDashboard } from './dashboard/admin-dashboard/admin-dashboard';
import { AdminUsersComponent } from './admin-users/admin-users';
import { CreateAccountComponent } from './create-account/create-account';
import { UpdateUserComponent } from './update-user/update-user';
import { AdminAccountsComponent } from './admin-accounts/admin-accounts';
import { RegisterComponent } from './auth/register/register';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },


{
  path:'register',component:RegisterComponent
},

  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_ADMIN' }
  },

  {
    path: 'admin/users',
    component: AdminUsersComponent,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_ADMIN' }
  },

  {
  path: 'admin/accounts/create',
  component: CreateAccountComponent,
  canActivate: [RoleGuard],
  data: { role: 'ROLE_ADMIN' }
},

  {
    path:'admin/accounts',
    component:AdminAccountsComponent
  },

  {
    path: 'admin/user/update/:userId',
    component: UpdateUserComponent,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_ADMIN' }
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
