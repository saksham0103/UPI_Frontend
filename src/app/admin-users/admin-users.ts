import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin';
import { HeaderComponent } from '../layout/header/header';
import { FooterComponent } from '../layout/footer/footer';
import { AdminNavbarComponent } from '../layout/admin-navbar/admin-navbar';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    AdminNavbarComponent
  ],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css'
})

export class AdminUsersComponent implements OnInit {

  users: any[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.listUsers(0, 20).subscribe((res: any) => {
      this.users = res.content;
    });
  }
}
