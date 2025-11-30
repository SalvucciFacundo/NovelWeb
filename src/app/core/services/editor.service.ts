import { Injectable, inject, signal } from '@angular/core';
import { 
  Firestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  collectionData,
  query,
  where,
  orderBy,
  Timestamp,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Character, Chapter, EditorConfig, EditorSymbols, ChapterMetadata } from '../models/editor.model';

@Injectable({
  providedIn: 'root'
})
export class EditorService {
  private firestore = inject(Firestore);
  
  // Default configuration
  private defaultConfig: EditorConfig = {
    darkMode: false,
    spellCheck: true,
    autoSave: true,
    autoSaveInterval: 30,
    fontSize: 16,
    fontFamily: 'Inter, sans-serif'
  };
  
  // Default symbols
  private defaultSymbols: EditorSymbols = {
    dialogue: { start: '[', end: ']' },
    thought: { start: '(', end: ')' },
    action: { start: '*', end: '*' }
  };
  
  // Signals for reactive state
  config = signal<EditorConfig>(this.defaultConfig);
  symbols = signal<EditorSymbols>(this.defaultSymbols);
  
  /**
   * Character Management
   */
  async saveCharacter(novelId: string, character: Character): Promise<void> {
    const charRef = doc(this.firestore, `novels/${novelId}/characters/${character.id}`);
    await setDoc(charRef, character);
  }
  
  async deleteCharacter(novelId: string, characterId: string): Promise<void> {
    const charRef = doc(this.firestore, `novels/${novelId}/characters/${characterId}`);
    await deleteDoc(charRef);
  }
  
  getCharacters(novelId: string): Observable<Character[]> {
    const charsCollection = collection(this.firestore, `novels/${novelId}/characters`);
    return collectionData(charsCollection, { idField: 'id' }) as Observable<Character[]>;
  }
  
  /**
   * Chapter Management
   */
  async saveChapter(chapter: Partial<Chapter>): Promise<string> {
    const chapterId = chapter.id || this.generateId();
    const chapterRef = doc(this.firestore, `chapters/${chapterId}`);
    
    const chapterData = {
      ...chapter,
      id: chapterId,
      updatedAt: Timestamp.now(),
      createdAt: chapter.createdAt || Timestamp.now()
    };
    
    await setDoc(chapterRef, chapterData, { merge: true });
    return chapterId;
  }
  
  async getChapter(chapterId: string): Promise<Chapter | null> {
    const chapterRef = doc(this.firestore, `chapters/${chapterId}`);
    const snapshot = await getDoc(chapterRef);
    
    if (!snapshot.exists()) return null;
    
    const data = snapshot.data();
    return {
      ...data,
      createdAt: data['createdAt']?.toDate(),
      updatedAt: data['updatedAt']?.toDate()
    } as Chapter;
  }
  
  getChaptersByNovel(novelId: string): Observable<Chapter[]> {
    const chaptersCollection = collection(this.firestore, 'chapters');
    const q = query(
      chaptersCollection,
      where('novelId', '==', novelId),
      orderBy('number', 'asc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Chapter[]>;
  }
  
  /**
   * Export chapter as file
   */
  exportChapterAsFile(chapter: Chapter, format: 'txt' | 'md' = 'md'): void {
    const content = this.formatChapterForExport(chapter, format);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const filename = this.generateFilename(chapter, format);
    
    this.downloadFile(blob, filename);
  }
  
  private formatChapterForExport(chapter: Chapter, format: 'txt' | 'md'): string {
    let content = '';
    
    if (format === 'md') {
      content += `# ${chapter.title}\n\n`;
      content += `**Palabras:** ${chapter.wordCount}\n`;
      content += `**Fecha:** ${chapter.updatedAt.toLocaleDateString()}\n\n`;
      
      if (chapter.metadata?.charactersUsed && chapter.metadata.charactersUsed.length > 0) {
        content += `**Personajes:** ${chapter.metadata.charactersUsed.join(', ')}\n\n`;
      }
      
      content += '---\n\n';
      content += chapter.content;
      
      if (chapter.metadata?.authorNotes) {
        content += `\n\n---\n\n**Notas del Autor:**\n${chapter.metadata.authorNotes}`;
      }
    } else {
      content += `${chapter.title}\n`;
      content += `${'='.repeat(chapter.title.length)}\n\n`;
      content += chapter.content;
    }
    
    return content;
  }
  
  private generateFilename(chapter: Chapter, format: string): string {
    const sanitizedTitle = chapter.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    const date = new Date().toISOString().split('T')[0];
    return `capitulo-${chapter.number}-${sanitizedTitle}-${date}.${format}`;
  }
  
  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
  
  /**
   * Text Processing & Utilities
   */
  countWords(text: string): number {
    if (!text) return 0;
    return text.split(/\s+/).filter(w => w.length > 0).length;
  }
  
  countParagraphs(text: string): number {
    if (!text) return 0;
    return text.split(/\n\n+/).filter(p => p.trim().length > 0).length;
  }
  
  extractCharactersUsed(text: string, characters: Character[]): string[] {
    const usedCharacters: string[] = [];
    
    characters.forEach(char => {
      if (text.includes(char.name)) {
        usedCharacters.push(char.name);
      }
    });
    
    return usedCharacters;
  }
  
  /**
   * Spell Check (basic implementation)
   * For production, integrate with a proper spell check library
   */
  checkSpelling(text: string): { word: string; suggestions: string[] }[] {
    // This is a placeholder - in production use a library like typo.js or hunspell
    const errors: { word: string; suggestions: string[] }[] = [];
    
    // Basic check for common Spanish errors
    const commonErrors: Record<string, string[]> = {
      'aver': ['a ver', 'haber'],
      'haber': ['a ver'],
      'hay': ['ahí', 'ay'],
      'echo': ['hecho'],
      'asta': ['hasta'],
      'valla': ['vaya', 'baya']
    };
    
    const words = text.split(/\s+/);
    words.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, '');
      if (commonErrors[cleanWord]) {
        errors.push({
          word: cleanWord,
          suggestions: commonErrors[cleanWord]
        });
      }
    });
    
    return errors;
  }
  
  /**
   * Configuration Management
   */
  updateConfig(updates: Partial<EditorConfig>): void {
    this.config.update(current => ({ ...current, ...updates }));
    this.saveConfigToLocalStorage();
  }
  
  loadConfigFromLocalStorage(): void {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return; // Skip if not in browser environment
    }
    
    const saved = localStorage.getItem('editorConfig');
    if (saved) {
      try {
        const config = JSON.parse(saved);
        this.config.set({ ...this.defaultConfig, ...config });
      } catch (e) {
        console.error('Error loading config:', e);
      }
    }
  }
  
  private saveConfigToLocalStorage(): void {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return; // Skip if not in browser environment
    }
    
    localStorage.setItem('editorConfig', JSON.stringify(this.config()));
  }
  
  /**
   * Utilities
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
