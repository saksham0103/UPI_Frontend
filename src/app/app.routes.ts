import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';

import { RoleGuard } from './guards/role-guard';

import { AdminDashboard } from './dashboard/admin-dashboard/admin-dashboard';
import { AdminUsersComponent } from './admin-users/admin-users';
import { AdminAccountsComponent } from './admin-accounts/admin-accounts';
import { CreateAccountComponent } from './create-account/create-account';
import { UpdateUserComponent } from './update-user/update-user';

import { UserDashboard } from './dashboard/user-dashboard/user-dashboard';
import { UserProfileComponent } from './Profile/user-profile/user-profile';
import { UserAccountComponent } from './user-account/user-account';
import { UserTransferComponent } from './user-transfer/user-transfer';
import { UserTransactionsComponent } from './user-transactions/user-transactions';

export const routes: Routes = [

  /* ================= AUTH ================= */

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  /* ================= ADMIN ================= */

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
    path: 'admin/accounts',
    component: AdminAccountsComponent,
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
    path: 'admin/user/update/:userId',
    component: UpdateUserComponent,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_ADMIN' }
  },

  /* ================= USER ================= */
  {
    path: 'user',
    component: UserDashboard,
    canActivate: [RoleGuard],
    data: { role: 'ROLE_USER' },
    children: [
      { path: 'profile', component: UserProfileComponent },
      { path: 'account', component: UserAccountComponent },
      { path: 'transfer', component: UserTransferComponent },
      { path: 'transactions', component: UserTransactionsComponent },
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
  },
  

  /* ================= FALLBACK ================= */

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }

];
