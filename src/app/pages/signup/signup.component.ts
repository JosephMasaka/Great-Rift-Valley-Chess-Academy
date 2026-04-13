import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignUpComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  loading = false;
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  signup() {
    this.errorMessage = '';
    
    if (this.password !== this.confirmPassword) {
      this.errorMessage = "Passwords do not match!";
      return;
    }

    this.loading = true;

    // ✅ Step 1: Get CSRF cookie
    this.auth.getCsrfCookie().subscribe({
      next: () => {

        // ✅ Step 2: Register
        this.auth.register(this.name, this.email, this.password, this.confirmPassword).subscribe({
          next: () => {
            this.loading = false;
            this.router.navigate(['/dashboard']);
          },
          error: (err) => {
            this.loading = false;
            console.error(err); // 🔥 log actual error
            this.errorMessage = err?.error?.message || 'Signup failed';
          }
        });

      },
      error: (err) => {
        this.loading = false;
        console.error(err);
        this.errorMessage = 'Could not initialize session';
      }
    });
  }

  signupWithGoogle() {
    
  }
}