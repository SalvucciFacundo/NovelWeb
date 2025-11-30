import { Component, inject, signal, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NovelService } from '../../core/services/novel.service';
import { Novel } from '../../core/models/novel.model';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [
    CommonModule, 
    MatIconModule, 
    MatButtonModule, 
    MatInputModule, 
    MatFormFieldModule, 
    MatChipsModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.scss']
})
export class LibraryComponent {
  private novelService = inject(NovelService);
  
  // Signals
  searchQuery = signal('');
  selectedGenre = signal('All');
  
  // Available genres
  genres = ['All', 'Fantasy', 'Sci-Fi', 'Romance', 'Horror', 'LitRPG', 'Action', 'Adventure', 'Mystery', 'Thriller'];
  
  // Get all published novels from Firebase
  allNovels = toSignal(this.novelService.getPublishedNovels(), { initialValue: [] });
  
  // Computed filtered novels based on search and genre
  filteredNovels = computed(() => {
    const novels = this.allNovels() || [];
    const search = this.searchQuery().toLowerCase();
    const genre = this.selectedGenre();
    
    return novels.filter(novel => {
      // Search filter (title, author, synopsis)
      const matchesSearch = 
        novel.title.toLowerCase().includes(search) ||
        novel.authorName?.toLowerCase().includes(search) ||
        novel.synopsis.toLowerCase().includes(search);
      
      // Genre filter
      const matchesGenre = 
        genre === 'All' || 
        novel.genres.includes(genre);
      
      return matchesSearch && matchesGenre;
    });
  });
  
  // Loading state
  isLoading = computed(() => !this.allNovels());
  
  // Empty state
  isEmpty = computed(() => this.filteredNovels().length === 0);

  selectGenre(genre: string) {
    this.selectedGenre.set(genre);
  }
  
  updateSearch(value: string) {
    this.searchQuery.set(value);
  }
  
  getNovelRating(novel: Novel): number {
    return novel.rating || 0;
  }
  
  getNovelAuthor(novel: Novel): string {
    return novel.authorName || 'Autor Desconocido';
  }
}
