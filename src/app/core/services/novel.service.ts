import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  collectionData, 
  doc, 
  docData, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { Novel } from '../models/novel.model';

@Injectable({
  providedIn: 'root'
})
export class NovelService {
  private firestore = inject(Firestore);
  private novelsCollection = collection(this.firestore, 'novels');

  /**
   * Get all published novels
   */
  getPublishedNovels(): Observable<Novel[]> {
    const q = query(
      this.novelsCollection, 
      where('status', '==', 'published'),
      orderBy('createdAt', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }).pipe(
      map((novels: any[]) => novels.map(n => this.convertTimestamps(n)))
    );
  }

  /**
   * Get novels by author ID
   */
  getNovelsByAuthor(authorId: string): Observable<Novel[]> {
    const q = query(
      this.novelsCollection,
      where('authorId', '==', authorId),
      orderBy('updatedAt', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }).pipe(
      map((novels: any[]) => novels.map(n => this.convertTimestamps(n)))
    );
  }

  /**
   * Get novels by genre
   */
  getNovelsByGenre(genre: string): Observable<Novel[]> {
    const q = query(
      this.novelsCollection,
      where('genres', 'array-contains', genre),
      where('status', '==', 'published'),
      orderBy('createdAt', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }).pipe(
      map((novels: any[]) => novels.map(n => this.convertTimestamps(n)))
    );
  }

  /**
   * Get a single novel by ID
   */
  getNovel(id: string): Observable<Novel | undefined> {
    const novelDoc = doc(this.firestore, `novels/${id}`);
    return docData(novelDoc, { idField: 'id' }).pipe(
      map((novel: any) => novel ? this.convertTimestamps(novel) : undefined)
    );
  }

  /**
   * Create a new novel
   */
  async createNovel(novelData: Partial<Novel>, authorId: string): Promise<string> {
    const newNovel = {
      ...novelData,
      authorId,
      status: 'draft',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      views: 0,
      likes: 0,
      rating: 0,
      totalRatings: 0,
      chapterCount: 0
    };
    
    const docRef = await addDoc(this.novelsCollection, newNovel);
    return docRef.id;
  }

  /**
   * Update an existing novel
   */
  async updateNovel(id: string, updates: Partial<Novel>): Promise<void> {
    const novelDoc = doc(this.firestore, `novels/${id}`);
    await updateDoc(novelDoc, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Delete a novel
   */
  async deleteNovel(id: string): Promise<void> {
    const novelDoc = doc(this.firestore, `novels/${id}`);
    await deleteDoc(novelDoc);
  }

  /**
   * Increment view count
   */
  async incrementViews(id: string): Promise<void> {
    const novelDoc = doc(this.firestore, `novels/${id}`);
    const novel = await docData(novelDoc).pipe(map(n => n as Novel)).toPromise();
    if (novel) {
      await updateDoc(novelDoc, {
        views: (novel.views || 0) + 1
      });
    }
  }

  /**
   * Convert Firestore Timestamps to Date objects
   */
  private convertTimestamps(novel: any): Novel {
    return {
      ...novel,
      createdAt: novel.createdAt?.toDate?.() || novel.createdAt,
      updatedAt: novel.updatedAt?.toDate?.() || novel.updatedAt
    };
  }
}
