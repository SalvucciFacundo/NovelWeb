import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-user-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './user-notifications.component.html',
  styleUrls: ['./user-notifications.component.scss']
})
export class UserNotificationsComponent {
  notifications = [
    {
      id: '1',
      type: 'chapter',
      title: 'Nuevo Capítulo',
      message: 'The Cosmic Weaver - Capítulo 16 ya está disponible',
      timestamp: new Date('2025-11-29T00:05:00'),
      read: false,
      icon: 'fa-book',
      actionUrl: '/reader/novel/1/chapter/16'
    },
    {
      id: '2',
      type: 'comment',
      title: 'Nuevo Comentario',
      message: 'Star Gazer respondió a tu comentario',
      timestamp: new Date('2025-11-28T22:30:00'),
      read: false,
      icon: 'fa-comment',
      actionUrl: '/reader/comments/123'
    },
    {
      id: '3',
      type: 'achievement',
      title: '¡Logro Desbloqueado!',
      message: 'Has obtenido "Lector Dedicado" - 100 capítulos leídos',
      timestamp: new Date('2025-11-28T20:15:00'),
      read: true,
      icon: 'fa-trophy',
      actionUrl: '/profile/achievements'
    },
    {
      id: '4',
      type: 'follow',
      title: 'Nuevo Seguidor',
      message: 'Void Walker comenzó a seguirte',
      timestamp: new Date('2025-11-28T18:00:00'),
      read: true,
      icon: 'fa-user-plus',
      actionUrl: '/profile/followers'
    },
    {
      id: '5',
      type: 'like',
      title: 'Me gusta',
      message: '15 personas dieron me gusta a tu comentario',
      timestamp: new Date('2025-11-28T15:45:00'),
      read: true,
      icon: 'fa-heart',
      actionUrl: '/reader/comments/120'
    }
  ];

  get unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  markAsRead(notification: any) {
    notification.read = true;
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
  }

  deleteNotification(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }
}
