import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports:[FormsModule,CommonModule],
  templateUrl: './register.html'
})
export class RegisterComponent {

  form: any = {};

  constructor(private auth: AuthService,
              private router: Router) {}

  register() {
    this.auth.register(this.form).subscribe(() => {
      alert('Registered successfully');
      this.router.navigate(['/login']);
    });
  }
}
