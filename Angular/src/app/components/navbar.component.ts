import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar">
      <div class="navbar-inner container">
        <a routerLink="/" class="brand">
          <span class="brand-icon"><i class='fas fa-car-alt'></i></span>
        </a>

          <a routerLink="/search" class="search">
            <span class="">Search</span>
          </a>
          
          <div class="nav-right">
            <span class="greeting">Cars :3</span>
          </div>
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
      width: 2rem;
      height: 2rem;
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
  
}
