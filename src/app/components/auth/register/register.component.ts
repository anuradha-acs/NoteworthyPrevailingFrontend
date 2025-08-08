
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../../services/auth.service';

// Custom validator for password confirmation
function passwordMatchValidator(control: AbstractControl): {[key: string]: any} | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { 'passwordMismatch': true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    ButtonModule, 
    InputTextModule, 
    DropdownModule, 
    CardModule,
    ToastModule
  ],
  providers: [MessageService],
  template: `
    <div class="register-container">
      <p-card header="Create Account" class="register-card">
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input 
                pInputText 
                id="firstName" 
                formControlName="firstName"
                [class.ng-invalid]="registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched"
              />
              <small 
                class="p-error" 
                *ngIf="registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched"
              >
                First name is required
              </small>
            </div>
            
            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input 
                pInputText 
                id="lastName" 
                formControlName="lastName"
                [class.ng-invalid]="registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched"
              />
              <small 
                class="p-error" 
                *ngIf="registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched"
              >
                Last name is required
              </small>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input 
              pInputText 
              id="email" 
              type="email"
              formControlName="email"
              [class.ng-invalid]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
            />
            <small 
              class="p-error" 
              *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
            >
              <span *ngIf="registerForm.get('email')?.errors?.['required']">Email is required</span>
              <span *ngIf="registerForm.get('email')?.errors?.['email']">Invalid email format</span>
            </small>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="password">Password</label>
              <input 
                pInputText 
                id="password" 
                type="password"
                formControlName="password"
                [class.ng-invalid]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
              />
              <small 
                class="p-error" 
                *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
              >
                Password is required (min 6 characters)
              </small>
            </div>

            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input 
                pInputText 
                id="confirmPassword" 
                type="password"
                formControlName="confirmPassword"
                [class.ng-invalid]="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched"
              />
              <small 
                class="p-error" 
                *ngIf="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched"
              >
                Please confirm your password
              </small>
            </div>
          </div>

          <div class="form-group" *ngIf="showRoleSelection">
            <label for="role">Role</label>
            <p-dropdown 
              id="role"
              formControlName="role"
              [options]="roles"
              optionLabel="label"
              optionValue="value"
              placeholder="Select Role"
            ></p-dropdown>
          </div>

          <small 
            class="p-error" 
            *ngIf="registerForm.errors?.['passwordMismatch'] && registerForm.get('confirmPassword')?.touched"
          >
            Passwords do not match
          </small>

          <div class="form-actions">
            <p-button 
              type="submit" 
              label="Register" 
              [disabled]="registerForm.invalid || loading"
              [loading]="loading"
            ></p-button>
            
            <p-button 
              type="button" 
              label="Back to Login" 
              severity="secondary"
              (onClick)="goToLogin()"
            ></p-button>
          </div>
        </form>
      </p-card>
      <p-toast></p-toast>
    </div>
  `,
  styles: [`
    .register-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f8f9fa;
      padding: 2rem;
    }
    .register-card {
      width: 100%;
      max-width: 600px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .form-group input,
    .form-group p-dropdown {
      width: 100%;
    }
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
    }
    .p-error {
      display: block;
      margin-top: 0.25rem;
    }
    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  showRoleSelection = false;
  
  roles = [
    { label: 'Employee', value: 'Employee' },
    { label: 'HR', value: 'HR' },
    { label: 'Manager', value: 'Manager' },
    { label: 'Admin', value: 'Admin' }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      role: ['Employee']
    }, { validators: passwordMatchValidator });

    // Check if current user is admin to show role selection
    this.showRoleSelection = this.authService.isAdmin();
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading = true;
      
      const formValue = this.registerForm.value;
      const userData = {
        first_name: formValue.firstName,
        last_name: formValue.lastName,
        email: formValue.email,
        password: formValue.password,
        role: this.showRoleSelection ? formValue.role : 'Employee'
      };
      
      this.authService.register(userData).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Registration successful! Please login.'
            });
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 2000);
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: response.message
            });
          }
        },
        error: (error) => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Registration failed. Please try again.'
          });
          console.error('Registration error:', error);
        }
      });
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
