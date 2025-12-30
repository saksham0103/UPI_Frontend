import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin';
import { HeaderComponent } from '../layout/header/header';
import { FooterComponent } from '../layout/footer/footer';
import { AdminNavbarComponent } from '../layout/admin-navbar/admin-navbar';

@Component({
  selector: 'app-update-user',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    AdminNavbarComponent
  ],
  templateUrl: './update-user.html',
  styleUrl: './update-user.css'
})
export class UpdateUserComponent implements OnInit {

  userId!: number;
  name = '';
  email = '';
  phone = '';
  newPassword = '';

  constructor(
    private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('userId'));
  }

  updateUser() {
    this.adminService.updateUserProfile({
      userId: this.userId,
      name: this.name,
      email: this.email,
      phone: this.phone
    }).subscribe(() => {

      if (this.newPassword) {
        this.adminService.resetUserPassword({
          userId: this.userId,
          newPassword: this.newPassword
        }).subscribe();
      }

      alert('User updated successfully');
      this.router.navigate(['/admin/users']);
    });
  }
}
