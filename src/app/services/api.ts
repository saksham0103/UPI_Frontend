import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { TokenService } from './token';

@Injectable({ providedIn: 'root' })
export class ApiService {

  constructor(
    private http: HttpClient,
    private tokenService: TokenService
  ) {}

  private getHeaders() {
    const token = this.tokenService.getToken();

    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      })
    };
  }

  // ✅ POST
  post(url: string, body: any) {
    return this.http.post(
      environment.apiUrl + url,
      body,
      this.getHeaders()
    );
  }

  // ✅ GET
  get(url: string) {
    return this.http.get(
      environment.apiUrl + url,
      this.getHeaders()
    );
  }

  // ✅ PUT  🔥 (THIS WAS MISSING)
  put(url: string, body: any) {
    return this.http.put(
      environment.apiUrl + url,
      body,
      this.getHeaders()
    );
  }
}
