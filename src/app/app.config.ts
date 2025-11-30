import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    provideFirebaseApp(() => initializeApp({
      apiKey: "AIzaSyBrQkiFWresXaJ-8hn2ANyvIYsWe6qKmds",
      authDomain: "webnovel-48b96.firebaseapp.com",
      projectId: "webnovel-48b96",
      storageBucket: "webnovel-48b96.firebasestorage.app",
      messagingSenderId: "468829465766",
      appId: "1:468829465766:web:7ce390c38c7be4f6d79867",
      measurementId: "G-JXYB839V2G"
    })),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};
