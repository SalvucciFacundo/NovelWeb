export interface Character {
  id: string;
  name: string;
  description?: string;
  role?: string;
}

export interface Chapter {
  id: string;
  novelId: string;
  title: string;
  content: string;
  number: number;
  wordCount: number;
  createdAt: Date;
  updatedAt: Date;
  metadata?: ChapterMetadata;
}

export interface ChapterMetadata {
  charactersUsed: string[];
  authorNotes?: string;
  tags?: string[];
}

export interface EditorConfig {
  darkMode: boolean;
  spellCheck: boolean;
  autoSave: boolean;
  autoSaveInterval: number; // in seconds
  fontSize: number;
  fontFamily: string;
}

export interface EditorSymbols {
  dialogue: { start: string; end: string };
  thought: { start: string; end: string };
  action: { start: string; end: string };
}

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'normal';
