import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-author-monetization',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatTabsModule],
  templateUrl: './author-monetization.component.html',
  styleUrls: ['./author-monetization.component.scss']
})
export class AuthorMonetizationComponent {
  stats = {
    totalEarnings: 12450.75,
    monthlyEarnings: 3250.50,
    pendingPayments: 850.25,
    totalSubscribers: 342,
    activeSubscribers: 298,
    averageRevenuePerUser: 10.89
  };

  recentPayments = [
    { id: '1', date: new Date('2025-11-25'), amount: 1250.50, status: 'completed', method: 'stripe', description: 'Pago mensual - Noviembre' },
    { id: '2', date: new Date('2025-10-25'), amount: 1180.25, status: 'completed', method: 'stripe', description: 'Pago mensual - Octubre' },
    { id: '3', date: new Date('2025-09-25'), amount: 950.75, status: 'completed', method: 'stripe', description: 'Pago mensual - Septiembre' }
  ];

  topNovels = [
    { title: 'The Cosmic Weaver', earnings: 4250.50, subscribers: 156 },
    { title: 'Neon Ronin', earnings: 3180.25, subscribers: 98 },
    { title: 'Void Walker', earnings: 2850.00, subscribers: 87 }
  ];

  isMonetizationEnabled = true;
}
