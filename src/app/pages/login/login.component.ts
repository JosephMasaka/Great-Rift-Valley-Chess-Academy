import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.loading = true;
    this.errorMessage = '';

    // ✅ Step 1: Get CSRF cookie
    this.auth.getCsrfCookie().subscribe({
      next: () => {

        // ✅ Step 2: Perform login
        this.auth.login(this.email, this.password).subscribe({
          next: () => {
            this.loading = false;
            this.router.navigate(['/studio']);
          },
          error: (err) => {
            this.loading = false;

            console.error('LOGIN ERROR:', err);

            // Better error handling
            if (err.status === 422) {
              this.errorMessage = 'Validation error';
            } else if (err.status === 401) {
              this.errorMessage = 'Invalid credentials';
            } else if (err.status === 419) {
              this.errorMessage = 'Session expired. Try again.';
            } else {
              this.errorMessage = err?.error?.message || 'Login failed';
            }
          }
        });

      },
      error: (err) => {
        this.loading = false;
        console.error('CSRF ERROR:', err);
        this.errorMessage = 'Could not initialize session';
      }
    });
  }

  loginWithGoogle() {
    
  }
}