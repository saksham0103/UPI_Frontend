import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UserService } from "../../services/user";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.css']
})
export class UserProfileComponent {

  profile: any = {};
  loading = true;
  success = '';
  error = '';

  constructor(private userService: UserService) {
    this.userService.getProfile().subscribe({
      next: res => {
        this.profile = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load profile';
        this.loading = false;
      }
    });
  }

  updateProfile() {
    this.userService.updateProfile(this.profile).subscribe({
      next: () => this.success = 'Profile updated successfully',
      error: () => this.error = 'Update failed'
    });
  }
}
