import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from '../../services/token';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {

  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }
}
