import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-token-wallet',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './token-wallet.component.html',
  styleUrls: ['./token-wallet.component.scss']
})
export class TokenWalletComponent {
  wallet = {
    balance: 1250,
    pendingEarnings: 350
  };

  transactions = [
    { id: '1', type: 'purchase', amount: 500, date: new Date('2025-11-28'), description: 'Compra de tokens' },
    { id: '2', type: 'spend', amount: -50, date: new Date('2025-11-27'), description: 'Capítulo: The Cosmic Weaver #15' },
    { id: '3', type: 'earn', amount: 150, date: new Date('2025-11-26'), description: 'Ingresos por suscripciones' },
    { id: '4', type: 'spend', amount: -30, date: new Date('2025-11-25'), description: 'Capítulo: Neon Ronin #8' },
    { id: '5', type: 'purchase', amount: 1000, date: new Date('2025-11-20'), description: 'Compra de tokens' }
  ];

  packages = [
    { tokens: 100, price: 4.99, bonus: 0 },
    { tokens: 500, price: 19.99, bonus: 50 },
    { tokens: 1000, price: 34.99, bonus: 150 },
    { tokens: 2500, price: 79.99, bonus: 500 }
  ];
}
