import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-account.html',
  styleUrls: ['./user-account.css']
})
export class UserAccountComponent implements OnInit {

  account: any = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getAccount().subscribe({
      next: res => this.account = res,
      error: () => this.account = null
    });
  }
}
