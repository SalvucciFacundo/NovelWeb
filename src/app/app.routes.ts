import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'library',
        loadComponent: () => import('./features/library/library.component').then(m => m.LibraryComponent)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard/dashboard').then(m => m.DashboardComponent)
    },
    {
        path: 'editor/new',
        loadComponent: () => import('./features/editor/editor/editor').then(m => m.EditorComponent)
    },
    {
        path: 'editor/:id',
        loadComponent: () => import('./features/editor/editor/editor').then(m => m.EditorComponent)
    },
    {
        path: 'publish',
        loadComponent: () => import('./features/dashboard/novel-create/publish-form').then(m => m.PublishFormComponent)
    },
    {
        path: 'arc',
        redirectTo: 'dashboard' // Placeholder for Arc
    },
    {
        path: 'profile',
        loadComponent: () => import('./features/user/user-profile.component').then(m => m.UserProfileComponent)
    },
    {
        path: 'achievements',
        loadComponent: () => import('./features/user/user-achievements.component').then(m => m.UserAchievementsComponent)
    },
    {
        path: 'monetization',
        loadComponent: () => import('./features/monetization/author-monetization.component').then(m => m.AuthorMonetizationComponent)
    },
    {
        path: 'monetization/pricing',
        loadComponent: () => import('./features/monetization/novel-pricing.component').then(m => m.NovelPricingComponent)
    },
    {
        path: 'monetization/wallet',
        loadComponent: () => import('./features/monetization/token-wallet.component').then(m => m.TokenWalletComponent)
    },
    {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/user-notifications.component').then(m => m.UserNotificationsComponent)
    },
    {
        path: 'reading-history',
        loadComponent: () => import('./features/reader/reading-history.component').then(m => m.ReadingHistoryComponent)
    },
    {
        path: 'reader-dashboard',
        loadComponent: () => import('./features/reader/reader-dashboard.component').then(m => m.ReaderDashboardComponent)
    },
    {
        path: 'reader/:novelId/chapter/:chapterId',
        loadComponent: () => import('./features/reader/immersive-reader.component').then(m => m.ImmersiveReaderComponent)
    },
    {
        path: 'search',
        loadComponent: () => import('./features/search/novel-search.component').then(m => m.NovelSearchComponent)
    },
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./features/auth/register.component').then(m => m.RegisterComponent)
    }
];
