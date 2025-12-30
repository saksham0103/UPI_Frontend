import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({ providedIn: 'root' })
export class AdminService {

  constructor(private api: ApiService) {}

  /* ================= DASHBOARD ================= */

  getTotalUsers() {
    return this.api.get('/api/admin/stats/users');
  }

  getTotalAccounts() {
    return this.api.get('/api/admin/stats/accounts');
  }

  getFrozenAccountsCount() {
    return this.api.get('/api/admin/stats/frozen-accounts');
  }

  getClosedAccountsCount() {
    return this.api.get('/api/admin/stats/closed-accounts');
  }

  /* ================= USERS ================= */

  listUsers(page = 0, size = 10) {
    return this.api.get(`/api/admin/user/list?page=${page}&size=${size}`);
  }


  updateUserProfile(data: {
    userId: number;
    name: string;
    email: string;
    phone: string;
  }) {
    return this.api.put('/api/admin/user/update-profile', data);
  }

  resetUserPassword(data: {
    userId: number;
    newPassword: string;
  }) {
    return this.api.put('/api/admin/user/reset-password', data);
  }

  createAccount(data: {
    userId: number;
    initialDeposit: number;
    accountType: string;
  }) {
    return this.api.post('/api/admin/account/create', data);
  }

  /* ================= ACCOUNTS ================= */

  listAccounts(search = '', page = 0, size = 10) {
    return this.api.get(
      `/api/admin/account/list?search=${search}&page=${page}&size=${size}`
    );
  }

  listAccountsByStatus(
    status: 'ACTIVE' | 'FROZEN' | 'CLOSED',
    page = 0,
    size = 10
  ) {
    return this.api.get(
      `/api/admin/account/status/${status}?page=${page}&size=${size}`
    );
  }

 

  freezeAccount(id: number) {
    return this.api.put(`/api/admin/account/freeze/${id}`, {});
  }

  activateAccount(id: number) {
    return this.api.put(`/api/admin/account/activate/${id}`, {});
  }

  closeAccount(id: number) {
    return this.api.put(`/api/admin/account/close/${id}`, {});
  }
}
