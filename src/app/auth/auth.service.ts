import { Injectable } from '@angular/core';
import { ApiService } from '../services/api';
import { TokenService } from '../services/token';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(
    private api: ApiService,
    private tokenService: TokenService
  ) {}

  login(data: { username: string; password: string }) {
    return this.api.post('/api/auth/login', data);
  }

  register(data: any) {
    return this.api.post('/api/auth/register', data);
  }

  logout() {
    this.tokenService.clear();
  }
}
