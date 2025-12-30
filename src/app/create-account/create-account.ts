import { Component, OnInit } from '@angular/core';
import { AdminService } from '../services/admin';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../layout/admin-navbar/admin-navbar';
import { HeaderComponent } from '../layout/header/header';
import { FooterComponent } from '../layout/footer/footer';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    AdminNavbarComponent
  ],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css'
})
export class CreateAccountComponent implements OnInit {

  users: any[] = [];
  selectedUser: any = null;
  initialDeposit = 0;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadUsersWithoutAccount();
  }

  /* ================= LOAD USERS ================= */

  loadUsersWithoutAccount() {
    this.adminService.listUsers(0, 100).subscribe({
      next: (res: any) => {
        this.users = res.content.filter(
          (u: any) => !u.hasAccount
        );
      }
    });
  }

  /* ================= UI ACTIONS ================= */

  openCreate(user: any) {
    this.selectedUser = user;
    this.initialDeposit = 0;
  }

  cancelCreate() {
    this.selectedUser = null;
    this.initialDeposit = 0;
  }

  /* ================= CREATE ACCOUNT ================= */

  createAccount() {
    if (!this.selectedUser || this.initialDeposit <= 0) {
      alert('Enter valid deposit');
      return;
    }

    this.adminService.createAccount({
      userId: this.selectedUser.id,
      initialDeposit: this.initialDeposit,
      accountType: 'SAVINGS'
    }).subscribe({
      next: () => {
        alert('Account created successfully');

        // 🔥 REMOVE USER FROM LIST
        this.users = this.users.filter(
          u => u.id !== this.selectedUser.id
        );

        this.cancelCreate();
      },
      error: () => alert('Failed to create account')
    });
  }
}
