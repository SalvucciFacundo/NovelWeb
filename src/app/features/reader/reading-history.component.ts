import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reading-history',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './reading-history.component.html',
  styleUrls: ['./reading-history.component.scss']
})
export class ReadingHistoryComponent {
  readingList = [
    {
      novelId: '1',
      novelTitle: 'The Cosmic Weaver',
      novelCover: '',
      currentChapter: 15,
      totalChapters: 50,
      lastReadAt: new Date('2025-11-29T00:00:00'),
      progressPercentage: 30
    },
    {
      novelId: '2',
      novelTitle: 'Neon Ronin',
      novelCover: '',
      currentChapter: 8,
      totalChapters: 30,
      lastReadAt: new Date('2025-11-28T20:00:00'),
      progressPercentage: 27
    },
    {
      novelId: '3',
      novelTitle: 'Void Walker',
      novelCover: '',
      currentChapter: 22,
      totalChapters: 25,
      lastReadAt: new Date('2025-11-27T18:00:00'),
      progressPercentage: 88
    }
  ];
}
