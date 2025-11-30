import { Component, inject, signal, computed, effect, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { EditorService } from '../../core/services/editor.service';
import { NovelService } from '../../core/services/novel.service';
import { Chapter } from '../../core/models/editor.model';
import { Novel } from '../../core/models/novel.model';
import { switchMap, of } from 'rxjs';

interface ReaderSettings {
  fontSize: number;
  fontFamily: string;
  theme: 'dark' | 'light' | 'sepia';
  lineHeight: number;
  textAlign: 'left' | 'justify' | 'center';
  maxWidth: number;
  autoScroll: boolean;
}

@Component({
  selector: 'app-immersive-reader',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatSliderModule,
    MatSelectModule,
    MatIconModule,
    FormsModule
  ],
  templateUrl: './immersive-reader.component.html',
  styleUrls: ['./immersive-reader.component.scss']
})
export class ImmersiveReaderComponent {
  private editorService = inject(EditorService);
  private novelService = inject(NovelService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  
  // Route params
  novelId = toSignal(this.route.paramMap.pipe(
    switchMap(params => of(params.get('novelId')))
  ));
  
  chapterId = toSignal(this.route.paramMap.pipe(
    switchMap(params => of(params.get('chapterId')))
  ));
  
  // Data
  novel = signal<Novel | undefined>(undefined);
  chapter = signal<Chapter | undefined>(undefined);
  allChapters = signal<Chapter[]>([]);
  isLoading = signal(true);
  
  // Reader Settings
  defaultSettings: ReaderSettings = {
    fontSize: 18,
    fontFamily: 'Inter',
    theme: 'dark',
    lineHeight: 1.8,
    textAlign: 'justify',
    maxWidth: 800,
    autoScroll: false
  };
  
  settings = signal<ReaderSettings>(this.defaultSettings);

  // Font options
  fontOptions = [
    { value: 'Inter', label: 'Inter (Sans-serif)' },
    { value: 'Georgia', label: 'Georgia (Serif)' },
    { value: 'Merriweather', label: 'Merriweather (Serif)' },
    { value: 'Open Sans', label: 'Open Sans (Sans-serif)' },
    { value: 'Crimson Text', label: 'Crimson Text (Serif)' }
  ];

  // Theme options
  themeOptions = [
    { value: 'dark', label: 'Oscuro' },
    { value: 'light', label: 'Claro' },
    { value: 'sepia', label: 'Sepia' }
  ];

  // UI State
  showSettings = signal(false);
  isFullscreen = signal(false);
  
  // Computed
  currentChapterIndex = computed(() => {
    const chapters = this.allChapters();
    const current = this.chapter();
    if (!current) return -1;
    return chapters.findIndex(c => c.id === current.id);
  });
  
  hasPreviousChapter = computed(() => this.currentChapterIndex() > 0);
  hasNextChapter = computed(() => {
    const index = this.currentChapterIndex();
    const total = this.allChapters().length;
    return index >= 0 && index < total - 1;
  });
  
  constructor() {
    // Load saved settings
    this.loadSettings();
    
    // Load data when route params change
    effect(() => {
      const novelId = this.novelId();
      const chapterId = this.chapterId();
      
      if (novelId && chapterId) {
        this.loadChapter(novelId, chapterId);
      }
    });
  }
  
  private loadSettings() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const saved = localStorage.getItem('readerSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.settings.set({ ...this.defaultSettings, ...parsed });
      } catch (e) {
        console.error('Error loading settings:', e);
      }
    }
  }
  
  private async loadChapter(novelId: string, chapterId: string) {
    this.isLoading.set(true);
    
    try {
      // Load novel
      this.novelService.getNovel(novelId).subscribe(novel => {
        if (novel) {
          this.novel.set(novel);
        }
      });
      
      // Load all chapters for navigation
      this.editorService.getChaptersByNovel(novelId).subscribe((chapters: Chapter[]) => {
        this.allChapters.set(chapters.sort((a: Chapter, b: Chapter) => a.number - b.number));
      });
      
      // Load current chapter
      const chapter = await this.editorService.getChapter(chapterId);
      if (chapter) {
        this.chapter.set(chapter);
        this.isLoading.set(false);
      } else {
        console.error('Chapter not found');
        this.isLoading.set(false);
      }
      
    } catch (error) {
      console.error('Error loading chapter:', error);
      this.isLoading.set(false);
    }
  }
  
  toggleSettings() {
    this.showSettings.update(v => !v);
  }
  
  toggleFullscreen() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      this.isFullscreen.set(true);
    } else {
      document.exitFullscreen();
      this.isFullscreen.set(false);
    }
  }
  
  saveSettings() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    localStorage.setItem('readerSettings', JSON.stringify(this.settings()));
    this.showSettings.set(false);
  }
  
  previousChapter() {
    const index = this.currentChapterIndex();
    if (index > 0) {
      const prevChapter = this.allChapters()[index - 1];
      this.router.navigate(['/reader', this.novelId(), 'chapter', prevChapter.id]);
    }
  }
  
  nextChapter() {
    const index = this.currentChapterIndex();
    const chapters = this.allChapters();
    if (index >= 0 && index < chapters.length - 1) {
      const nextChapter = chapters[index + 1];
      this.router.navigate(['/reader', this.novelId(), 'chapter', nextChapter.id]);
    }
  }
  
  goToChapterList() {
    this.router.navigate(['/novel', this.novelId()]);
  }
}
