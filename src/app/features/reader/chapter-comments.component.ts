import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-chapter-comments',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule],
  templateUrl: './chapter-comments.component.html',
  styleUrls: ['./chapter-comments.component.scss']
})
export class ChapterCommentsComponent {
  newComment = '';
  
  reactions = [
    { type: 'like', icon: 'fa-thumbs-up', count: 245, userReacted: false },
    { type: 'love', icon: 'fa-heart', count: 189, userReacted: true },
    { type: 'laugh', icon: 'fa-face-laugh', count: 67, userReacted: false },
    { type: 'wow', icon: 'fa-face-surprise', count: 34, userReacted: false }
  ];

  comments = [
    {
      id: '1',
      userName: 'Cosmic Reader',
      userAvatar: '',
      content: '¡Este capítulo estuvo increíble! No puedo esperar por el siguiente.',
      createdAt: new Date('2025-11-28T15:30:00'),
      likes: 45,
      replies: [
        {
          id: '1-1',
          userName: 'Star Gazer',
          content: '¡Totalmente de acuerdo! El plot twist fue épico.',
          createdAt: new Date('2025-11-28T16:00:00'),
          likes: 12
        }
      ]
    },
    {
      id: '2',
      userName: 'Void Walker',
      userAvatar: '',
      content: 'La forma en que desarrollaste al protagonista es magistral.',
      createdAt: new Date('2025-11-28T14:20:00'),
      likes: 32,
      replies: []
    }
  ];

  toggleReaction(reaction: any) {
    reaction.userReacted = !reaction.userReacted;
    reaction.count += reaction.userReacted ? 1 : -1;
  }

  postComment() {
    if (this.newComment.trim()) {
      console.log('Posting comment:', this.newComment);
      this.newComment = '';
    }
  }

  likeComment(comment: any) {
    comment.likes++;
  }
}
