import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reader-profile',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTabsModule, RouterModule],
  templateUrl: './reader-profile.component.html',
  styleUrls: ['./reader-profile.component.scss']
})
export class ReaderProfileComponent {
  user = {
    name: 'Lector Espacial',
    email: 'lector@webnovel.com',
    joinDate: 'Noviembre 2025',
    readingStats: {
      novelsRead: 42,
      chaptersRead: 1337,
      hoursReading: 156
    }
  };

  readingHistory = [
    { title: 'The Cosmic Weaver', lastChapter: 'Chapter 15', progress: 60 },
    { title: 'Neon Ronin', lastChapter: 'Chapter 8', progress: 30 },
    { title: 'Void Walker', lastChapter: 'Chapter 22', progress: 85 }
  ];

  favorites = [
    { title: 'Dragon\'s Breath', author: 'Fire Keeper' },
    { title: 'System Apocalypse', author: 'Level Up' }
  ];
}
