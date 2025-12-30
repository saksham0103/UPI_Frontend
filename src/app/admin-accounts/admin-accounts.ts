import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../services/admin';
import { HeaderComponent } from '../layout/header/header';
import { FooterComponent } from '../layout/footer/footer';
import { AdminNavbarComponent } from '../layout/admin-navbar/admin-navbar';
import { TokenService } from '../services/token';

@Component({
  selector: 'app-admin-accounts',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    AdminNavbarComponent
  ],
  templateUrl: './admin-accounts.html',
  styleUrl: './admin-accounts.css'
})
export class AdminAccountsComponent implements OnInit {

  accounts: any[] = [];

  search = '';
  status?: 'ACTIVE' | 'FROZEN' | 'CLOSED';

  page = 0;
  size = 10;
  totalPages = 0;

  loading = false;
  error = '';
  actionLoading = false;

  constructor(
    private adminService: AdminService,
    private route: ActivatedRoute,
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.status = params['status'];
      this.search = '';          // 🔧 reset search
      this.page = 0;
      this.loadAccounts();
    });
  }

  /* ============================
     📄 LOAD ACCOUNTS
     ============================ */
  loadAccounts() {
    this.loading = true;
    this.error = '';

    const request$ = this.status
      ? this.adminService.listAccountsByStatus(this.status, this.page, this.size)
      : this.adminService.listAccounts(this.search, this.page, this.size);

    request$.subscribe({
      next: (res: any) => {
        this.accounts = res.content;
        this.totalPages = res.totalPages;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load accounts';
        this.loading = false;
      }
    });
  }

  onSearch() {
    this.page = 0;
    this.loadAccounts();
  }

  /* ============================
     📄 PAGINATION
     ============================ */
  nextPage() {
    if (this.page + 1 < this.totalPages) {
      this.page++;
      this.loadAccounts();
    }
  }

  prevPage() {
    if (this.page > 0) {
      this.page--;
      this.loadAccounts();
    }
  }

  /* ============================
     ⚙ ACCOUNT ACTIONS
     ============================ */
  freeze(id: number) {
    this.actionLoading = true;
    this.adminService.freezeAccount(id).subscribe(() => {
      this.actionLoading = false;
      this.loadAccounts();
    });
  }

  activate(id: number) {
    this.actionLoading = true;
    this.adminService.activateAccount(id).subscribe(() => {
      this.actionLoading = false;
      this.loadAccounts();
    });
  }

  close(id: number) {
    if (confirm('Are you sure you want to close this account?')) {
      this.actionLoading = true;
      this.adminService.closeAccount(id).subscribe(() => {
        this.actionLoading = false;
        this.loadAccounts();
      });
    }
  }

  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }
}
