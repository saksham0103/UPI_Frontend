import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UserService } from "../services/user";

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-transactions.html'
})
export class UserTransactionsComponent {

  transactions: any[] = [];

  constructor(private userService: UserService) {
    this.userService.getTransactions()
      .subscribe(res => this.transactions = res as any[]);
  }
}
