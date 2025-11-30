import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NovelService } from '../../../core/services/novel.service';
import { AuthService } from '../../../core/services/auth.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-novel-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './novel-create.html',
  styleUrl: './novel-create.css'
})
export class NovelCreateComponent {
  private novelService = inject(NovelService);
  private authService = inject(AuthService);
  private router = inject(Router);

  title = '';
  synopsis = '';
  genres = '';

  async createNovel() {
    const user = await this.authService.user$.pipe(take(1)).toPromise();
    if (!user) return;

    await this.novelService.createNovel({
      title: this.title,
      synopsis: this.synopsis,
      genres: this.genres.split(',').map(g => g.trim())
    }, user.uid);

    this.router.navigate(['/dashboard']);
  }
}
