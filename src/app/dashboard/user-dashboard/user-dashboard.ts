import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { UserProfile } from './user-dashboard-model';
import { TokenService } from '../../services/token';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  imports:[],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class UserDashboard implements OnInit {

  profile!: UserProfile;
  loading = true;
  error = '';

  constructor(
    private api: ApiService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this.api.get('/api/user/profile/profile').subscribe({
      next: (res: any) => {
        this.profile = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load profile';
        this.loading = false;
      }
    });
  }

  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }
}
