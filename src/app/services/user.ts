import { Injectable } from "@angular/core";
import { ApiService } from "./api";

@Injectable({ providedIn: 'root' })
export class UserService {

  constructor(private api: ApiService) {}

  getProfile() {
    return this.api.get('/api/user/profile');
  }

  updateProfile(data: any) {
    return this.api.put('/api/user/profile', data);
  }

  getAccount() {
    return this.api.get('/api/user/account');
  }

  generateOtp() {
    return this.api.post('/api/user/otp/generate', {});
  }

  transferMoney(data: any) {
    return this.api.post('/api/user/transaction/transfer', data);
  }

  getTransactions() {
    return this.api.get('/api/user/transaction/history');
  }
}

