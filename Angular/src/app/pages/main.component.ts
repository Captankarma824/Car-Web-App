import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'main-menu',
  standalone: true,
  imports: [FormsModule],
  template:
    `
    <div class = "auth-page">
      <div class="card auth-card">
        <h1 class="auth-title">Welcome to the Casino</h1>
        <p class="auth-subtitle">Avaliable Games</p>

        <button
          class="btn btn-primary btn-block"
          [disabled]="submittingB()"
          (click)="onBlackjack()"
        >
          @if (submittingB()) { Loading BlackJack } @else { BlackJack }
        </button>
        

        <button
          class="btn btn-primary btn-block"
          [disabled]="submittingS()"
          (click)="onSlots()"
        >
          @if (submittingS()) { Loading Slots } @else { Slots }
        </button>
        

        <button
          class="btn btn-primary btn-block"
          [disabled]="submittingR()"
          (click)="onRoulette()"
        >
          @if (submittingR()) { Loading Roulette } @else { Roulette }
        </button>
      </div>
    </div>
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
  private auth = inject(AuthService);

  //submiting signals
  submittingB = signal(false);
  submittingR = signal(false);
  submittingS = signal(false);

  //send to blackjack
  onBlackjack(): void {
    this.submittingB.set(true);
    this.router.navigate(['/blackjack'])
  }

  //send to slots
  onSlots(): void {
    this.submittingS.set(true);
    this.router.navigate(['/slots'])
  }

  //send to roulette
  onRoulette(): void {
    this.submittingR.set(true);
    this.router.navigate(['/roulette'])
  }

  ngOnInit() {
    this.auth.balance();
  }

}