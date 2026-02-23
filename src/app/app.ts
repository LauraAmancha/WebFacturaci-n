import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  // RouterOutlet es el contenedor dinámico que cambiará de Login a Reporte
  template: `<router-outlet></router-outlet>`
})
export class App {
  title = 'reporte-pdf-app';
}
