import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({ providedIn: 'root' })
export class AdminService {

  constructor(private api: ApiService) {}

  // 📊 DASHBOARD STATS
  getTotalUsers() {
    return this.api.get('/api/admin/stats/users');
  }

  getTotalAccounts() {
    return this.api.get('/api/admin/stats/accounts');
  }

  getFrozenAccounts() {
    return this.api.get('/api/admin/stats/frozen-accounts');
  }

  // 🏦 ACCOUNT ACTIONS
  createAccount(data: {
    userId: number;
    initialDeposit: number;
    accountType: string;
  }) {
    return this.api.post('/api/admin/account/create', data);
  }


  freezeAccount(accountId: number) {
    return this.api.put(`/api/admin/account/${accountId}/freeze`, {});
  }

  closeAccount(accountId: number) {
    return this.api.put(`/api/admin/account/${accountId}/close`, {});
  }
}
