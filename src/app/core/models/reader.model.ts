export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  chapterId: string;
  content: string;
  createdAt: Date;
  likes: number;
  replies?: Comment[];
  isEdited: boolean;
}

export interface Reaction {
  type: 'like' | 'love' | 'laugh' | 'wow' | 'sad' | 'angry';
  count: number;
  userReacted: boolean;
}

export interface Notification {
  id: string;
  type: 'comment' | 'like' | 'follow' | 'chapter' | 'achievement' | 'payment';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
  icon?: string;
}

export interface ReadingProgress {
  novelId: string;
  novelTitle: string;
  novelCover?: string;
  currentChapter: number;
  totalChapters: number;
  lastReadAt: Date;
  progressPercentage: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export interface ReaderStats {
  totalNovelsRead: number;
  totalChaptersRead: number;
  totalReadingTime: number; // in minutes
  favoriteGenre: string;
  readingStreak: number; // days
  achievements: Achievement[];
}

export interface ContentReport {
  id: string;
  reporterId: string;
  contentType: 'novel' | 'chapter' | 'comment';
  contentId: string;
  reason: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: Date;
}

export interface ReaderPreferences {
  fontSize: number;
  fontFamily: string;
  theme: 'dark' | 'light' | 'sepia';
  lineHeight: number;
  textAlign: 'left' | 'justify';
  autoScroll: boolean;
}
