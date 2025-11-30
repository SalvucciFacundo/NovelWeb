import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatSliderModule } from '@angular/material/slider';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-novel-search',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatButtonModule,
    MatChipsModule,
    MatSliderModule
  ],
  templateUrl: './novel-search.component.html',
  styleUrls: ['./novel-search.component.scss']
})
export class NovelSearchComponent implements OnInit {
  searchQuery = '';
  searchSubject = new Subject<string>();
  
  // Filters
  selectedGenres: string[] = [];
  selectedStatus: string = 'all';
  selectedSort: string = 'popular';
  minRating: number = 0;
  
  genres = [
    'Fantasy', 'Sci-Fi', 'Romance', 'Horror', 'Mystery',
    'Adventure', 'LitRPG', 'Isekai', 'Cultivation', 'Urban Fantasy'
  ];

  statusOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'ongoing', label: 'En Curso' },
    { value: 'completed', label: 'Completadas' },
    { value: 'hiatus', label: 'En Pausa' }
  ];

  sortOptions = [
    { value: 'popular', label: 'Más Populares' },
    { value: 'recent', label: 'Más Recientes' },
    { value: 'rating', label: 'Mejor Valoradas' },
    { value: 'views', label: 'Más Vistas' },
    { value: 'chapters', label: 'Más Capítulos' }
  ];

  // Mock search results
  searchResults = [
    {
      id: '1',
      title: 'The Cosmic Weaver',
      author: 'Stellar Scribe',
      synopsis: 'In a universe woven from starlight, one weaver must mend the tear in reality before all existence unravels.',
      genres: ['Sci-Fi', 'Fantasy'],
      rating: 4.8,
      views: 125000,
      chapters: 50,
      status: 'ongoing',
      cover: ''
    },
    {
      id: '2',
      title: 'Neon Ronin',
      author: 'Cyber Katana',
      synopsis: 'A samurai in a cyberpunk Tokyo, fighting for honor in a godless city of neon and steel.',
      genres: ['Sci-Fi', 'Adventure'],
      rating: 4.5,
      views: 98000,
      chapters: 30,
      status: 'ongoing',
      cover: ''
    },
    {
      id: '3',
      title: 'Void Walker',
      author: 'Abyss Gazer',
      synopsis: 'Walking through the void was easy. Coming back was the hard part.',
      genres: ['Horror', 'Mystery'],
      rating: 4.9,
      views: 156000,
      chapters: 25,
      status: 'completed',
      cover: ''
    },
    {
      id: '4',
      title: 'Dragon\'s Breath',
      author: 'Fire Keeper',
      synopsis: 'When dragons return to a world that forgot them, one rider must unite the kingdoms.',
      genres: ['Fantasy', 'Adventure'],
      rating: 4.2,
      views: 87000,
      chapters: 45,
      status: 'ongoing',
      cover: ''
    }
  ];

  filteredResults = [...this.searchResults];
  showFilters = false;

  ngOnInit() {
    this.searchSubject
      .pipe(debounceTime(300))
      .subscribe(query => {
        this.performSearch();
      });
  }

  onSearchInput() {
    this.searchSubject.next(this.searchQuery);
  }

  performSearch() {
    let results = [...this.searchResults];

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(novel =>
        novel.title.toLowerCase().includes(query) ||
        novel.author.toLowerCase().includes(query) ||
        novel.synopsis.toLowerCase().includes(query)
      );
    }

    // Filter by genres
    if (this.selectedGenres.length > 0) {
      results = results.filter(novel =>
        this.selectedGenres.some(genre => novel.genres.includes(genre))
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'all') {
      results = results.filter(novel => novel.status === this.selectedStatus);
    }

    // Filter by rating
    if (this.minRating > 0) {
      results = results.filter(novel => novel.rating >= this.minRating);
    }

    // Sort results
    switch (this.selectedSort) {
      case 'recent':
        // Mock: would sort by date
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'views':
        results.sort((a, b) => b.views - a.views);
        break;
      case 'chapters':
        results.sort((a, b) => b.chapters - a.chapters);
        break;
      default: // popular
        results.sort((a, b) => b.views - a.views);
    }

    this.filteredResults = results;
  }

  toggleGenre(genre: string) {
    const index = this.selectedGenres.indexOf(genre);
    if (index > -1) {
      this.selectedGenres.splice(index, 1);
    } else {
      this.selectedGenres.push(genre);
    }
    this.performSearch();
  }

  clearFilters() {
    this.selectedGenres = [];
    this.selectedStatus = 'all';
    this.selectedSort = 'popular';
    this.minRating = 0;
    this.performSearch();
  }

  get hasActiveFilters(): boolean {
    return this.selectedGenres.length > 0 ||
           this.selectedStatus !== 'all' ||
           this.minRating > 0;
  }
}
