import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-user-achievements',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatTabsModule, MatProgressBarModule],
  templateUrl: './user-achievements.component.html',
  styleUrls: ['./user-achievements.component.scss']
})
export class UserAchievementsComponent {
  userStats = {
    totalAchievements: 24,
    unlockedAchievements: 12,
    totalPoints: 3450,
    level: 15,
    nextLevelPoints: 4000
  };

  achievements = [
    {
      id: '1',
      name: 'Primer Paso',
      description: 'Lee tu primer capítulo',
      icon: 'fa-book-open',
      rarity: 'common',
      unlocked: true,
      unlockedAt: new Date('2025-11-01'),
      points: 50,
      progress: 1,
      maxProgress: 1
    },
    {
      id: '2',
      name: 'Lector Dedicado',
      description: 'Lee 100 capítulos',
      icon: 'fa-book',
      rarity: 'rare',
      unlocked: true,
      unlockedAt: new Date('2025-11-15'),
      points: 200,
      progress: 100,
      maxProgress: 100
    },
    {
      id: '3',
      name: 'Maratonista',
      description: 'Lee 10 capítulos en un día',
      icon: 'fa-fire',
      rarity: 'epic',
      unlocked: true,
      unlockedAt: new Date('2025-11-20'),
      points: 300,
      progress: 10,
      maxProgress: 10
    },
    {
      id: '4',
      name: 'Crítico Literario',
      description: 'Escribe 50 comentarios',
      icon: 'fa-comment',
      rarity: 'rare',
      unlocked: false,
      points: 250,
      progress: 32,
      maxProgress: 50
    },
    {
      id: '5',
      name: 'Coleccionista',
      description: 'Agrega 25 novelas a favoritos',
      icon: 'fa-heart',
      rarity: 'epic',
      unlocked: false,
      points: 350,
      progress: 18,
      maxProgress: 25
    },
    {
      id: '6',
      name: 'Leyenda Literaria',
      description: 'Lee 1000 capítulos',
      icon: 'fa-crown',
      rarity: 'legendary',
      unlocked: false,
      points: 1000,
      progress: 245,
      maxProgress: 1000
    },
    {
      id: '7',
      name: 'Racha Imparable',
      description: 'Lee durante 30 días consecutivos',
      icon: 'fa-calendar-check',
      rarity: 'epic',
      unlocked: false,
      points: 500,
      progress: 12,
      maxProgress: 30
    },
    {
      id: '8',
      name: 'Explorador de Géneros',
      description: 'Lee novelas de 10 géneros diferentes',
      icon: 'fa-compass',
      rarity: 'rare',
      unlocked: true,
      unlockedAt: new Date('2025-11-25'),
      points: 200,
      progress: 10,
      maxProgress: 10
    },
    {
      id: '9',
      name: 'Velocista',
      description: 'Lee 50 capítulos en una semana',
      icon: 'fa-bolt',
      rarity: 'epic',
      unlocked: false,
      points: 400,
      progress: 28,
      maxProgress: 50
    },
    {
      id: '10',
      name: 'Maestro del Universo',
      description: 'Desbloquea todos los logros',
      icon: 'fa-trophy',
      rarity: 'legendary',
      unlocked: false,
      points: 5000,
      progress: 12,
      maxProgress: 24
    }
  ];

  get unlockedAchievements() {
    return this.achievements.filter(a => a.unlocked);
  }

  get lockedAchievements() {
    return this.achievements.filter(a => !a.unlocked);
  }

  get progressPercentage() {
    return (this.userStats.totalPoints / this.userStats.nextLevelPoints) * 100;
  }

  getRarityColor(rarity: string): string {
    const colors: any = {
      common: '#9ca3af',
      rare: '#3b82f6',
      epic: '#a855f7',
      legendary: '#f59e0b'
    };
    return colors[rarity] || '#9ca3af';
  }

  getRarityLabel(rarity: string): string {
    const labels: any = {
      common: 'Común',
      rare: 'Raro',
      epic: 'Épico',
      legendary: 'Legendario'
    };
    return labels[rarity] || 'Común';
  }
}
