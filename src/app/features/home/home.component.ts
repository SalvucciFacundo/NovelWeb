import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NovelService } from '../../core/services/novel.service';
import { AuthService } from '../../core/services/auth.service';
import { Novel } from '../../core/models/novel.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  private novelService = inject(NovelService);
  private authService = inject(AuthService);
  
  // Get current user
  user = toSignal(this.authService.user$);
  
  // Get featured novels from Firebase (published novels, limited to 6)
  allNovels = toSignal(this.novelService.getPublishedNovels(), { initialValue: [] });
  
  // Get first 6 novels as featured
  featuredNovels = signal<Novel[]>([]);
  
  constructor() {
    // Update featured novels when data loads
    this.novelService.getPublishedNovels().subscribe(novels => {
      this.featuredNovels.set(novels.slice(0, 6));
    });
  }
}
