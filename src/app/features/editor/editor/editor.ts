import { Component, inject, signal, computed, effect, ViewChild, ElementRef, OnDestroy, HostListener } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NovelService } from '../../../core/services/novel.service';
import { EditorService } from '../../../core/services/editor.service';
import { AuthService } from '../../../core/services/auth.service';
import { Novel } from '../../../core/models/novel.model';
import { Character, Chapter, HeadingLevel } from '../../../core/models/editor.model';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './editor.html',
  styleUrls: ['./editor.scss']
})
export class EditorComponent implements OnDestroy {
  private novelService = inject(NovelService);
  private editorService = inject(EditorService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  
  @ViewChild('editorInput') editorInput!: ElementRef<HTMLTextAreaElement>;
  
  // Signals
  novel = signal<Novel | undefined>(undefined);
  content = signal('');
  characters = signal<Character[]>([]);
  selectedCharacter = signal<Character | null>(null);
  authorNotes = signal('');
  isSaving = signal(false);
  lastSaved = signal<Date | null>(null);
  spellErrors = signal<{ word: string; suggestions: string[] }[]>([]);
  
  // Character editing
  editingCharId = signal<string | null>(null);
  editingCharName = signal('');
  
  // Config from service
  config = this.editorService.config;
  
  // Computed values
  wordCount = computed(() => this.editorService.countWords(this.content()));
  charCount = computed(() => this.content().length);
  paragraphCount = computed(() => this.editorService.countParagraphs(this.content()));
  charactersUsed = computed(() => 
    this.editorService.extractCharactersUsed(this.content(), this.characters())
  );
  
  // Auto-save interval
  private autoSaveInterval: any;
  private currentChapterId: string | null = null;
  
  // New character form
  newCharName = signal('');
  showCharacterForm = signal(false);
  
  constructor() {
    // Load novel and characters
    effect(() => {
      const novelId = this.route.snapshot.paramMap.get('id');
      if (novelId && novelId !== 'new') {
        this.loadNovel(novelId);
        this.loadCharacters(novelId);
      }
    });
    
    // Load config from localStorage
    this.editorService.loadConfigFromLocalStorage();
    
    // Setup auto-save
    this.setupAutoSave();
  }
  
  ngOnDestroy(): void {
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
    }
  }
  
  /**
   * Keyboard Shortcuts
   */
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey) {
      switch (event.key.toLowerCase()) {
        case 's':
          event.preventDefault();
          this.saveChapter();
          break;
        case 'd':
          event.preventDefault();
          this.insertSymbol('[', ']');
          break;
        case 't':
          event.preventDefault();
          this.insertSymbol('(', ')');
          break;
        case 'a':
          if (event.shiftKey) {
            event.preventDefault();
            this.insertSymbol('*', '*');
          }
          break;
      }
    }
  }
  
  /**
   * Load Data
   */
  private async loadNovel(novelId: string) {
    this.novelService.getNovel(novelId).subscribe(novel => {
      if (novel) {
        this.novel.set(novel);
      }
    });
  }
  
  private loadCharacters(novelId: string) {
    this.editorService.getCharacters(novelId).subscribe(chars => {
      this.characters.set(chars);
    });
  }
  
  /**
   * Character Management
   */
  insertCharacterName(char: Character) {
    this.insertTextAtCursor(`${char.name}: `);
    this.snackBar.open(`Insertado: ${char.name}`, 'OK', { duration: 1500 });
  }
  
  startEditCharacter(char: Character) {
    this.editingCharId.set(char.id);
    this.editingCharName.set(char.name);
  }
  
  saveCharacterEdit(char: Character) {
    const newName = this.editingCharName().trim();
    if (!newName) {
      this.editingCharId.set(null);
      return;
    }
    
    if (newName !== char.name) {
      // Update in local list
      this.characters.update(chars => 
        chars.map(c => c.id === char.id ? { ...c, name: newName } : c)
      );
      
      // Update in Firebase if novel exists
      const novelId = this.novel()?.id;
      if (novelId) {
        this.editorService.saveCharacter(novelId, { ...char, name: newName })
          .catch(err => console.error('Error updating character:', err));
      }
      
      this.snackBar.open('Personaje actualizado', 'OK', { duration: 1500 });
    }
    
    this.editingCharId.set(null);
  }
  
  async addCharacter() {
    const name = this.newCharName().trim();
    if (!name) {
      this.snackBar.open('Ingresa un nombre', 'OK', { duration: 2000 });
      return;
    }
    
    const newChar: Character = {
      id: `char-${Date.now()}`,
      name
    };
    
    // Add to local list
    this.characters.update(chars => [...chars, newChar]);
    this.newCharName.set('');
    this.showCharacterForm.set(false);
    this.snackBar.open('Personaje agregado', 'OK', { duration: 2000 });
    
    // Save to Firebase if novel exists
    const novelId = this.novel()?.id;
    if (novelId) {
      try {
        await this.editorService.saveCharacter(novelId, newChar);
      } catch (error) {
        console.error('Error saving character to Firebase:', error);
      }
    }
  }
  
  async deleteCharacter(char: Character) {
    if (confirm(`¿Eliminar a ${char.name}?`)) {
      // Remove from local list
      this.characters.update(chars => chars.filter(c => c.id !== char.id));
      this.snackBar.open('Personaje eliminado', 'OK', { duration: 2000 });
      
      // Delete from Firebase if novel exists
      const novelId = this.novel()?.id;
      if (novelId) {
        try {
          await this.editorService.deleteCharacter(novelId, char.id);
        } catch (error) {
          console.error('Error deleting character from Firebase:', error);
        }
      }
    }
  }
  
  /**
   * Text Insertion
   */
  insertSymbol(start: string, end: string) {
    if (!this.editorInput) return;
    
    const textarea = this.editorInput.nativeElement;
    const selectionStart = textarea.selectionStart;
    const selectionEnd = textarea.selectionEnd;
    const text = this.content();
    
    const before = text.substring(0, selectionStart);
    const selected = text.substring(selectionStart, selectionEnd);
    const after = text.substring(selectionEnd);
    
    const newContent = `${before}${start}${selected}${end}${after}`;
    this.content.set(newContent);
    
    // Restore cursor position
    setTimeout(() => {
      textarea.focus();
      const newPos = selectionStart + start.length + selected.length;
      textarea.setSelectionRange(newPos, newPos);
    });
  }
  
  formatAsTitle() {
    if (!this.editorInput) return;
    
    const textarea = this.editorInput.nativeElement;
    const selectionStart = textarea.selectionStart;
    const selectionEnd = textarea.selectionEnd;
    const text = this.content();
    
    const before = text.substring(0, selectionStart);
    const selected = text.substring(selectionStart, selectionEnd);
    const after = text.substring(selectionEnd);
    
    if (!selected) {
      this.snackBar.open('Selecciona el texto que quieres convertir en título', 'OK', { duration: 2000 });
      return;
    }
    
    // Wrap in special markers that can be styled with CSS
    const formatted = `【${selected}】`;
    const newContent = `${before}${formatted}${after}`;
    this.content.set(newContent);
    
    setTimeout(() => {
      textarea.focus();
      const newPos = selectionStart + formatted.length;
      textarea.setSelectionRange(newPos, newPos);
    });
  }
  
  private insertTextAtCursor(text: string) {
    if (!this.editorInput) return;
    
    const textarea = this.editorInput.nativeElement;
    const selectionStart = textarea.selectionStart;
    const currentText = this.content();
    
    const before = currentText.substring(0, selectionStart);
    const after = currentText.substring(selectionStart);
    
    const newContent = `${before}${text}${after}`;
    this.content.set(newContent);
    
    setTimeout(() => {
      textarea.focus();
      const newPos = selectionStart + text.length;
      textarea.setSelectionRange(newPos, newPos);
    });
  }
  
  /**
   * Save & Export
   */
  async saveChapter() {
    const novelId = this.novel()?.id;
    if (!novelId) {
      this.snackBar.open('No hay novela seleccionada', 'OK', { duration: 3000 });
      return;
    }
    
    this.isSaving.set(true);
    
    try {
      const chapter: Partial<Chapter> = {
        id: this.currentChapterId || undefined,
        novelId,
        title: 'Capítulo',
        content: this.content(),
        number: 1,
        wordCount: this.wordCount(),
        metadata: {
          charactersUsed: this.charactersUsed(),
          authorNotes: this.authorNotes()
        }
      };
      
      const chapterId = await this.editorService.saveChapter(chapter);
      this.currentChapterId = chapterId;
      this.lastSaved.set(new Date());
      
      this.snackBar.open('Capítulo guardado', 'OK', { duration: 2000 });
    } catch (error) {
      console.error('Error saving chapter:', error);
      this.snackBar.open('Error al guardar', 'OK', { duration: 3000 });
    } finally {
      this.isSaving.set(false);
    }
  }
  
  exportChapter(format: 'txt' | 'md' = 'md') {
    const chapter: Chapter = {
      id: this.currentChapterId || 'temp',
      novelId: this.novel()?.id || '',
      title: 'Capítulo',
      content: this.content(),
      number: 1,
      wordCount: this.wordCount(),
      createdAt: new Date(),
      updatedAt: new Date(),
      metadata: {
        charactersUsed: this.charactersUsed(),
        authorNotes: this.authorNotes()
      }
    };
    
    this.editorService.exportChapterAsFile(chapter, format);
    this.snackBar.open(`Exportado como .${format}`, 'OK', { duration: 2000 });
  }
  
  /**
   * Spell Check
   */
  runSpellCheck() {
    const errors = this.editorService.checkSpelling(this.content());
    this.spellErrors.set(errors);
    
    if (errors.length === 0) {
      this.snackBar.open('No se encontraron errores', 'OK', { duration: 2000 });
    } else {
      this.snackBar.open(`${errors.length} posibles errores encontrados`, 'Ver', { duration: 5000 });
    }
  }
  
  /**
   * Configuration
   */
  toggleDarkMode() {
    this.editorService.updateConfig({ darkMode: !this.config().darkMode });
  }
  
  toggleSpellCheck() {
    this.editorService.updateConfig({ spellCheck: !this.config().spellCheck });
  }
  
  /**
   * Auto-save
   */
  private setupAutoSave() {
    effect(() => {
      const autoSave = this.config().autoSave;
      const interval = this.config().autoSaveInterval;
      
      if (this.autoSaveInterval) {
        clearInterval(this.autoSaveInterval);
      }
      
      if (autoSave) {
        this.autoSaveInterval = setInterval(() => {
          if (this.content() && this.novel()) {
            this.saveChapter();
          }
        }, interval * 1000);
      }
    });
  }
}
