import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UserService } from "../services/user";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-transfer.html'
})
export class UserTransferComponent {

  from = '';
  to = '';
  amount = 0;
  otp = '';

  constructor(private userService: UserService) {}

  generateOtp() {
    this.userService.generateOtp()
      .subscribe(() => alert('OTP sent'));
  }

  transfer() {
    this.userService.transferMoney({
      fromAccount: this.from,
      toAccount: this.to,
      amount: this.amount,
      otp: this.otp
    }).subscribe(() => alert('Transfer successful'));
  }
}
