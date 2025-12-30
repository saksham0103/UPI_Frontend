import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin';
import { Router } from '@angular/router';
import { TokenService } from '../../services/token';
import { AdminNavbarComponent } from '../../layout/admin-navbar/admin-navbar';
import { FooterComponent } from '../../layout/footer/footer';
import { HeaderComponent } from '../../layout/header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    AdminNavbarComponent,
    FooterComponent,
    HeaderComponent,
    CommonModule
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {

  totalUsers = 0;
  totalAccounts = 0;
  frozenAccounts = 0;
  closedAccounts = 0;

  loading = true;
  error = '';

  constructor(
    private adminService: AdminService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats() {
    this.loading = true;

    this.adminService.getTotalUsers().subscribe({
      next: (res: any) => this.totalUsers = res.count
    });

    this.adminService.getTotalAccounts().subscribe({
      next: (res: any) => this.totalAccounts = res.count
    });

    this.adminService.getFrozenAccountsCount().subscribe({
      next: (res: any) => this.frozenAccounts = res.count
    });

    this.adminService.getClosedAccountsCount().subscribe({
      next: (res: any) => {
        this.closedAccounts = res.count;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load dashboard data';
        this.loading = false;
      }
    });
  }

  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }

  goToUsers() {
    this.router.navigate(['/admin/users']);
  }

  goToAccounts(status?: string) {
    this.router.navigate(['/admin/accounts'], {
      queryParams: status ? { status } : {}
    });
  }
}
