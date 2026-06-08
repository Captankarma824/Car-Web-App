import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'main-menu',
  standalone: true,
  imports: [FormsModule],
  template:
    `
    <div class = "Banner"> </div>
    <div class = "brands"> </div>
  `,
  styles: [`
    .auth-page {
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding-top: var(--space-2xl);
    }
    .auth-subtitle {
      color: var(--color-text-muted);
      font-size: 0.95rem;
      margin-bottom: var(--space-xl);
    }
    .auth-card {
      width: 100%;
      max-width: 420px;
    }
    .auth-title {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 400;
      margin-bottom: var(--space-xs);
    }
    
  `]
})
export class MainComponent {
  private router = inject(Router);

  //submiting signals
  submittingB = signal(false);
  submittingR = signal(false);
  submittingS = signal(false);

}