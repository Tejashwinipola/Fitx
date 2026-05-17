import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-register',
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="logo">
          <span class="logo-icon">💪</span>
          <h1>FitX</h1>
          <p>Create your account to get started.</p>
        </div>
        <form (ngSubmit)="onRegister()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="name" name="name" placeholder="John Doe" required />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" placeholder="you@example.com" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" placeholder="Min 8 characters" required />
          </div>
          <div class="error" *ngIf="error">{{ error }}</div>
          <button type="submit" [disabled]="loading" class="btn-primary">
            {{ loading ? 'Creating account...' : 'Create Account' }}
          </button>
        </form>
        <p class="switch-link">Already have an account? <a routerLink="/auth/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f0f4f8; }
    .auth-card { background: white; padding: 2.5rem; border-radius: 16px; width: 100%; max-width: 420px; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .logo { text-align: center; margin-bottom: 2rem; }
    .logo-icon { font-size: 2.5rem; }
    .logo h1 { font-size: 2rem; font-weight: 700; color: #1a1a2e; margin: 0.5rem 0 0; }
    .logo p { color: #666; margin: 0.5rem 0 0; }
    .form-group { margin-bottom: 1.25rem; }
    label { display: block; font-size: 0.875rem; font-weight: 500; color: #333; margin-bottom: 0.5rem; }
    input { width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 1rem; box-sizing: border-box; transition: border-color 0.2s; }
    input:focus { outline: none; border-color: #4f46e5; }
    .btn-primary { width: 100%; padding: 0.875rem; background: #4f46e5; color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .btn-primary:hover { background: #4338ca; }
    .btn-primary:disabled { background: #a5b4fc; cursor: not-allowed; }
    .error { color: #e53e3e; font-size: 0.875rem; margin-bottom: 1rem; }
    .switch-link { text-align: center; margin-top: 1.5rem; color: #666; font-size: 0.9rem; }
    .switch-link a { color: #4f46e5; text-decoration: none; font-weight: 500; }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onRegister(): void {
    this.loading = true;
    this.error = '';
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.error = 'Registration failed. Email may already exist.'; this.loading = false; }
    });
  }
}
