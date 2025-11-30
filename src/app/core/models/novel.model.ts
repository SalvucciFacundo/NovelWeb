export interface Novel {
  id: string;
  title: string;
  synopsis: string;
  coverUrl?: string;
  genres: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  authorName?: string;
  authorPhotoURL?: string;
  
  // Stats
  views?: number;
  likes?: number;
  rating?: number;
  totalRatings?: number;
  chapterCount?: number;
  
  // Metadata
  tags?: string[];
  language?: string;
  mature?: boolean;
}
