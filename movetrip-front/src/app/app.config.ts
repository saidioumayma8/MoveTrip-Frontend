import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideHttpClient, withFetch} from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Import FormsModule

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()), // Provide HttpClient
    importProvidersFrom(FormsModule), // Provide FormsModule
    provideHttpClient(withFetch())
  ]
};
