import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// 1. Añadimos withFetch a la importación
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // 2. Activamos withFetch aquí adentro para modernizar las peticiones
    provideHttpClient(withFetch())
  ]
};
