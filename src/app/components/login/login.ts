import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  // Importamos FormsModule para poder capturar lo que el usuario escribe en las cajas de texto
  imports: [CommonModule, FormsModule],
  // Todo el diseño visual (HTML y CSS) lo metemos directamente aquí
  template: `
    <div style="max-width: 350px; margin: 80px auto; padding: 30px; border: 1px solid #ddd; border-radius: 8px; font-family: Arial, sans-serif; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color: #333; margin-bottom: 20px;">Iniciar Sesión</h2>

      <form (ngSubmit)="ingresar()">
        <div style="margin-bottom: 15px;">
          <label style="font-size: 14px; color: #555;">Usuario:</label>
          <input type="text" [(ngModel)]="usuario" name="usuario" style="width: 100%; padding: 10px; margin-top: 5px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;" required>
        </div>

        <div style="margin-bottom: 20px;">
          <label style="font-size: 14px; color: #555;">Contraseña:</label>
          <input type="password" [(ngModel)]="password" name="password" style="width: 100%; padding: 10px; margin-top: 5px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;" required>
        </div>

        <button type="submit" style="width: 100%; padding: 12px; background-color: #0056b3; color: white; border: none; border-radius: 4px; font-size: 16px; cursor: pointer;">
          Entrar
        </button>

        <p *ngIf="error" style="color: #d9534f; text-align: center; margin-top: 15px; font-size: 14px; font-weight: bold;">Credenciales incorrectas</p>
      </form>
    </div>
  `
})
export class LoginComponent {
  // Variables que guardan lo que el usuario escribe
  usuario: string = '';
  password: string = '';
  error: boolean = false;

  // Inyectamos el Router para poder cambiar de pantalla
  constructor(private router: Router) {}

  // Lógica simulada: Si el usuario es "admin" y la clave "123", lo dejamos pasar
  ingresar() {
    if (this.usuario === 'admin' && this.password === '123') {
      this.error = false;
      // Navegamos a la pantalla de tu reporte PDF
      this.router.navigate(['/reporte']);
    } else {
      this.error = true;
    }
  }
}
