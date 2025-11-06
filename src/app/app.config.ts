import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(), provideFirebaseApp(() => initializeApp({ projectId: "cadastro-de-produtos-anna", appId: "1:581792315745:web:ce4f9210ae0c693f95ad20", storageBucket: "cadastro-de-produtos-anna.firebasestorage.app", apiKey: "AIzaSyCy0FaL7SoMNgLGdxrMqfhO6GFiOMyi-os", authDomain: "cadastro-de-produtos-anna.firebaseapp.com", messagingSenderId: "581792315745", projectNumber: "581792315745", version: "2" })), provideFirestore(() => getFirestore())
  ]
};
