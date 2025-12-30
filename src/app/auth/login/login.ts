import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { TokenService } from '../../services/token';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FooterComponent } from '../../layout/footer/footer';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,FooterComponent
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']   // ✅ FIXED
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private auth: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  login() {
    this.auth.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.tokenService.setToken(res.token);
        this.tokenService.setRole(res.role);

        // ROLE BASED REDIRECT
        if (res.role === 'ROLE_ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }
      },
      error: err => {
        alert(err.error?.message || 'Login failed');
      }
    });
  }
  goToRegister() {
    this.router.navigate(['/register']);
  }
  
}
