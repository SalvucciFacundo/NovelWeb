import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-reader-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatTabsModule],
  templateUrl: './reader-dashboard.component.html',
  styleUrls: ['./reader-dashboard.component.scss']
})
export class ReaderDashboardComponent {
  userName = 'Lector Espacial';

  stats = {
    novelsReading: 5,
    chaptersRead: 342,
    readingStreak: 12,
    hoursReading: 156,
    favoriteGenre: 'Sci-Fi',
    achievementsUnlocked: 12
  };

  continueReading = [
    {
      novelId: '1',
      title: 'The Cosmic Weaver',
      author: 'Stellar Scribe',
      currentChapter: 15,
      totalChapters: 50,
      progress: 30,
      lastRead: new Date('2025-11-29T00:00:00'),
      cover: ''
    },
    {
      novelId: '2',
      title: 'Neon Ronin',
      author: 'Cyber Katana',
      currentChapter: 8,
      totalChapters: 30,
      progress: 27,
      lastRead: new Date('2025-11-28T20:00:00'),
      cover: ''
    },
    {
      novelId: '3',
      title: 'Void Walker',
      author: 'Abyss Gazer',
      currentChapter: 22,
      totalChapters: 25,
      progress: 88,
      lastRead: new Date('2025-11-27T18:00:00'),
      cover: ''
    }
  ];

  recommendations = [
    {
      id: '4',
      title: 'Dragon\'s Breath',
      author: 'Fire Keeper',
      synopsis: 'When dragons return to a world that forgot them, one rider must unite the kingdoms.',
      genres: ['Fantasy', 'Adventure'],
      rating: 4.2,
      reason: 'Basado en tu interés en Fantasy'
    },
    {
      id: '5',
      title: 'System Apocalypse',
      author: 'Level Up',
      synopsis: 'The world ended. The System began. Survive or die.',
      genres: ['LitRPG', 'Sci-Fi'],
      rating: 4.6,
      reason: 'Lectores similares también leyeron esto'
    },
    {
      id: '6',
      title: 'Starship Chronicles',
      author: 'Void Captain',
      synopsis: 'A crew of misfits navigating the dangers of deep space.',
      genres: ['Sci-Fi', 'Adventure'],
      rating: 4.4,
      reason: 'Porque te gusta Sci-Fi'
    }
  ];

  recentActivity = [
    {
      type: 'chapter',
      message: 'Leíste el capítulo 15 de The Cosmic Weaver',
      timestamp: new Date('2025-11-29T00:00:00'),
      icon: 'fa-book-open'
    },
    {
      type: 'comment',
      message: 'Comentaste en Neon Ronin',
      timestamp: new Date('2025-11-28T22:30:00'),
      icon: 'fa-comment'
    },
    {
      type: 'achievement',
      message: 'Desbloqueaste "Explorador de Géneros"',
      timestamp: new Date('2025-11-28T20:15:00'),
      icon: 'fa-trophy'
    },
    {
      type: 'favorite',
      message: 'Agregaste Void Walker a favoritos',
      timestamp: new Date('2025-11-27T19:00:00'),
      icon: 'fa-heart'
    }
  ];

  trendingNovels = [
    { title: 'The Cosmic Weaver', views: 125000, trend: 'up' },
    { title: 'Neon Ronin', views: 98000, trend: 'up' },
    { title: 'Void Walker', views: 156000, trend: 'stable' }
  ];
}
