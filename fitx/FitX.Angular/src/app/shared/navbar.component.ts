import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <span>💪</span> FitX
      </div>
      <div class="nav-links" *ngIf="isLoggedIn">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/workouts" routerLinkActive="active">Workouts</a>
        <a routerLink="/nutrition" routerLinkActive="active">Nutrition</a>
        <a routerLink="/goals" routerLinkActive="active">Goals</a>
        <a routerLink="/admin" routerLinkActive="active" *ngIf="isAdmin">Admin</a>
      </div>
      <div class="nav-user" *ngIf="isLoggedIn">
        <span class="user-name">{{ userName }}</span>
        <button (click)="logout()" class="btn-logout">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { display: flex; align-items: center; padding: 0 2rem; height: 64px; background: #1a1a2e; color: white; position: sticky; top: 0; z-index: 100; }
    .nav-brand { font-size: 1.4rem; font-weight: 700; margin-right: 3rem; letter-spacing: -0.5px; }
    .nav-links { display: flex; gap: 0.25rem; flex: 1; }
    .nav-links a { color: rgba(255,255,255,0.7); text-decoration: none; padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.9rem; transition: all 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: white; background: rgba(255,255,255,0.1); }
    .nav-user { display: flex; align-items: center; gap: 1rem; }
    .user-name { font-size: 0.9rem; color: rgba(255,255,255,0.8); }
    .btn-logout { padding: 0.4rem 1rem; background: transparent; color: white; border: 1px solid rgba(255,255,255,0.3); border-radius: 8px; cursor: pointer; font-size: 0.85rem; transition: all 0.2s; }
    .btn-logout:hover { background: rgba(255,255,255,0.1); }
  `]
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;
  userName = '';

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      this.isAdmin = user?.role === 'Admin';
      this.userName = user?.name || '';
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
