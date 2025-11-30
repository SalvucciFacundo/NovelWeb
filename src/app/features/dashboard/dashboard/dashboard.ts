import { Component, inject, signal, computed, effect } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Novel } from '../../../core/models/novel.model';
import { NovelService } from '../../../core/services/novel.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    MatButtonModule, 
    MatIconModule, 
    MatCardModule,
    MatChipsModule,
    MatDialogModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  private novelService = inject(NovelService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  
  // Current user
  user = toSignal(this.authService.user$);
  
  // Author's novels from Firebase
  private authorNovels = signal<Novel[]>([]);
  
  // Loading state
  isLoading = signal(true);
  
  // Computed stats
  stats = computed(() => {
    const novels = this.authorNovels();
    return {
      totalNovels: novels.length,
      publishedNovels: novels.filter(n => n.status === 'published').length,
      draftNovels: novels.filter(n => n.status === 'draft').length,
      totalViews: novels.reduce((sum, n) => sum + (n.views || 0), 0),
      totalLikes: novels.reduce((sum, n) => sum + (n.likes || 0), 0),
      totalChapters: novels.reduce((sum, n) => sum + (n.chapterCount || 0), 0),
      avgRating: this.calculateAvgRating(novels)
    };
  });
  
  // Filter signals
  selectedFilter = signal<'all' | 'published' | 'draft'>('all');
  
  // Filtered novels
  filteredNovels = computed(() => {
    const novels = this.authorNovels();
    const filter = this.selectedFilter();
    
    if (filter === 'all') return novels;
    return novels.filter(n => n.status === filter);
  });
  
  constructor() {
    // Load author's novels when user is available
    effect(() => {
      const currentUser = this.user();
      if (currentUser) {
        this.loadAuthorNovels(currentUser.uid);
      }
    });
  }
  
  private async loadAuthorNovels(authorId: string) {
    this.isLoading.set(true);
    this.novelService.getNovelsByAuthor(authorId).subscribe({
      next: (novels) => {
        this.authorNovels.set(novels);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading novels:', error);
        this.isLoading.set(false);
      }
    });
  }
  
  private calculateAvgRating(novels: Novel[]): number {
    const novelsWithRating = novels.filter(n => n.rating && n.rating > 0);
    if (novelsWithRating.length === 0) return 0;
    
    const sum = novelsWithRating.reduce((acc, n) => acc + (n.rating || 0), 0);
    return Number((sum / novelsWithRating.length).toFixed(1));
  }
  
  setFilter(filter: 'all' | 'published' | 'draft') {
    this.selectedFilter.set(filter);
  }
  
  createNovel() {
    this.router.navigate(['/editor/new']);
  }
  
  editNovel(novelId: string) {
    this.router.navigate(['/editor', novelId]);
  }
  
  async publishNovel(novel: Novel) {
    if (novel.status === 'published') {
      // Unpublish
      await this.novelService.updateNovel(novel.id, { status: 'draft' });
    } else {
      // Publish
      await this.novelService.updateNovel(novel.id, { status: 'published' });
    }
  }
  
  async deleteNovel(novel: Novel) {
    if (confirm(`¿Estás seguro de que quieres eliminar "${novel.title}"?`)) {
      try {
        await this.novelService.deleteNovel(novel.id);
      } catch (error) {
        console.error('Error deleting novel:', error);
        alert('Error al eliminar la novela');
      }
    }
  }
  
  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'published': 'Publicada',
      'draft': 'Borrador',
      'archived': 'Archivada'
    };
    return labels[status] || status;
  }
}
