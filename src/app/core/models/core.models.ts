export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  bio?: string;
  createdAt: Date;
}

export interface Novel {
  id: string;
  authorId: string;
  title: string;
  synopsis: string;
  coverUrl?: string;
  genres: string[];
  status: 'ongoing' | 'completed' | 'hiatus';
  createdAt: Date;
  updatedAt: Date;
  likes: number;
  views: number;
}

export interface Chapter {
  id: string;
  novelId: string;
  title: string;
  content: string; // HTML or JSON content from editor
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Character {
  id: string;
  novelId: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  aliases?: string[]; // For autocomplete variations
}
