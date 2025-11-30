import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar class="navbar">
      <div class="navbar-content container">
        <a routerLink="/" class="logo">
          <i class="fa-solid fa-book-journal-whills"></i>
          <span>WebNovel Platform</span>
        </a>
        
        <nav class="nav-links">
          <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
            <i class="fa-solid fa-house"></i>
            Inicio
          </a>
          <a mat-button routerLink="/library" routerLinkActive="active">
            <i class="fa-solid fa-book-open"></i>
            Biblioteca
          </a>
          <a mat-button routerLink="/dashboard" routerLinkActive="active">
            <i class="fa-solid fa-gauge-high"></i>
            Escritorio
          </a>
        </nav>
        
        <div class="user-actions">
          @if (authService.user$ | async; as user) {
            <button mat-icon-button>
              <i class="fa-solid fa-bell"></i>
            </button>
            <button mat-icon-button routerLink="/profile" [title]="user.displayName || user.email">
              @if (user.photoURL) {
                <img [src]="user.photoURL" class="user-avatar" [alt]="user.displayName">
              } @else {
                <i class="fa-solid fa-user-astronaut"></i>
              }
            </button>
            <button mat-icon-button (click)="logout()" title="Cerrar sesión">
              <i class="fa-solid fa-right-from-bracket"></i>
            </button>
          } @else {
            <a mat-button routerLink="/login" class="auth-btn">
              <i class="fa-solid fa-right-to-bracket"></i>
              Login
            </a>
            <a mat-button routerLink="/register" class="auth-btn register">
              <i class="fa-solid fa-user-plus"></i>
              Registro
            </a>
          }
        </div>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .navbar {
      background: var(--glass-bg);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--glass-border);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    .navbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--neon-blue);
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 1px;
      text-shadow: 0 0 10px rgba(0, 243, 255, 0.4);
      
      i {
        font-size: 1.75rem;
        width: 1.75rem;
        height: 1.75rem;
        color: var(--neon-purple);
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    
    .nav-links {
      display: flex;
      gap: 1rem;
      
      a {
        color: var(--text-secondary);
        font-family: var(--font-display);
        letter-spacing: 1px;
        transition: all 0.3s;
        
        &:hover {
          color: var(--neon-blue);
          text-shadow: 0 0 8px var(--neon-blue);
          background: rgba(0, 243, 255, 0.05);
        }

        &.active {
          background: rgba(0, 243, 255, 0.1);
          color: var(--neon-blue);
          border: 1px solid var(--neon-blue);
          box-shadow: 0 0 15px rgba(0, 243, 255, 0.2);
        }
      }
    }
    
    .user-actions {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      
      button {
        color: var(--text-secondary);
        
        &:hover {
          color: var(--neon-pink);
          text-shadow: 0 0 8px var(--neon-pink);
        }
      }

      .user-avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        object-fit: cover;
        border: 1px solid var(--neon-blue);
      }

      .auth-btn {
        color: var(--text-secondary);
        font-family: var(--font-display);
        letter-spacing: 1px;
        
        &:hover {
          color: var(--neon-blue);
          background: rgba(0, 243, 255, 0.05);
        }

        &.register {
          border: 1px solid var(--neon-blue);
          color: var(--neon-blue);
          border-radius: var(--radius-md);
          
          &:hover {
            background: var(--neon-blue);
            color: var(--space-black);
            box-shadow: 0 0 15px rgba(0, 243, 255, 0.3);
          }
        }
      }
    }
    
    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }
    }
  `]
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}
