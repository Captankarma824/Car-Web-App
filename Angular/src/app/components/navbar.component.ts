import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-inner container">
        <a routerLink="/" class="brand">
          <span class="brand-icon">$</span>
          <span class="brand-text">Kyles Casino</span>
        </a>

        @if (auth.isLoggedIn()) {

        @if(auth.userRole() ==='admin'){
          <a routerLink="/admin" class="settings">
            <span class="">Admin</span>
          </a>
        }
        @else{
          <a routerLink="/settings" class="settings">
            <span class="">Settings</span>
          </a>
          }
        
          <div class="nav-right">
            <span class="greeting">{{ auth.userName() }}</span>
            <span class="balance">{{ auth.balance() }}</span>
            <button class="btn btn-ghost btn-sm" (click)="auth.logout()">
              Sign out
            </button>
          </div>
        } @else {
          <div class="nav-right">
            <a routerLink="/login" routerLinkActive="active" class="nav-link">Sign in</a>
            <a routerLink="/register" class="btn btn-primary btn-sm">Register</a>
          </div>
        }
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      height: 64px;
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border);
      position: sticky;
      top: 0;
      z-index: 100;
      backdrop-filter: blur(12px);
      background: rgba(255,255,255,.88);
    }
    .navbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.25rem;
      color: var(--color-text);
      font-weight: 600;
    }
    .brand:hover { color: var(--color-text); }
    .brand-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      background: var(--color-accent);
      color: #fff;
      font-size: 1rem;
      font-weight: 700;
    }
    .brand-text em {
      font-family: var(--font-display);
      font-style: italic;
      font-weight: 400;
    }
    .nav-right {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }
    .greeting {
      font-size: 0.88rem;
      color: var(--color-text-muted);
    }
    .nav-link {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--color-text-muted);
      transition: color .15s;
    }
    .nav-link:hover, .nav-link.active {
      color: var(--color-accent);
    }

    span{
      text-align:center;
    }
  `],
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
}
