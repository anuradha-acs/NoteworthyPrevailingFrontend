import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  providers: [],
  template: `
    <div class="login-container">
      <div class="login-card">
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              [class.ng-invalid]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
            />
            <small
              class="p-error"
              *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
            >
              Email is required
            </small>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              [class.ng-invalid]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
            />
            <small
              class="p-error"
              *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
            >
              Password is required
            </small>
          </div>

          <div class="form-actions">
            <button
              type="submit"
              [disabled]="loginForm.invalid || loading"
            >Login</button>

            <button
              type="button"
              (click)="goToRegister()"
            >Register</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f8f9fa;
      padding: 2rem;
    }
    .login-card {
      width: 100%;
      max-width: 400px;
      padding: 2rem;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }
    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 1rem;
    }
    .form-group input.ng-invalid {
      border-color: red;
    }
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
    }
    .form-actions button {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: background-color 0.3s;
    }
    .form-actions button[type="submit"] {
      background-color: #007bff;
      color: white;
    }
    .form-actions button[type="button"] {
      background-color: #6c757d;
      color: white;
    }
    .form-actions button:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
    }
    .p-error {
      display: block;
      margin-top: 0.25rem;
      color: red;
      font-size: 0.875rem;
    }
    @media (max-width: 480px) {
      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;

      const { email, password } = this.loginForm.value;

      this.authService.login(email, password).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            // Removed MessageService dependency
            // this.messageService.add({
            //   severity: 'success',
            //   summary: 'Success',
            //   detail: 'Login successful!'
            // });
            this.router.navigate(['/dashboard']);
          } else {
            // Removed MessageService dependency
            // this.messageService.add({
            //   severity: 'error',
            //   summary: 'Error',
            //   detail: response.message
            // });
            console.error('Login failed:', response.message); // Log error to console
          }
        },
        error: (error) => {
          this.loading = false;
          // Removed MessageService dependency
          // this.messageService.add({
          //   severity: 'error',
          //   summary: 'Error',
          //   detail: 'Login failed. Please try again.'
          // });
          console.error('Login error:', error); // Log error to console
        }
      });
    }
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}