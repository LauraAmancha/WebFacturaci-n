import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Utilizamos un endpoint público para simular una base de datos real
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  // Este método realiza la petición asíncrona (GET) para traer la lista de usuarios
  obtenerDatos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
