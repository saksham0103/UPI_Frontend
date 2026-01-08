import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { TokenService } from '../../services/token';

@Component({
  selector: 'app-user-navbar',
  standalone: true,
  imports:[RouterOutlet,RouterLink],
  templateUrl: './user-navbar.html'
})
export class UserNavbarComponent {

  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }
}
