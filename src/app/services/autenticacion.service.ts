// src/app/services/autenticacion.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {

  // Apunta a tu backend en Spring Boot
  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient, private router: Router) { }

  /**
   * Llama al endpoint de login del backend.
   *
   *
   */
  login(credenciales: { documentoIdentidad: string, password: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, credenciales).pipe(
      tap(respuesta => {
        // Guarda el token en el localStorage al iniciar sesión
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('rol', respuesta.rol);
      })
    );
  }

  /**
   * Cierra la sesión
   */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('rol');
    this.router.navigate(['/login']); // Redirige a login al cerrar sesión
  }

  /**
   * Verifica si el usuario está autenticado
   */
  estaLogueado(): boolean {
    return localStorage.getItem('token') !== null;
  }

  /**
   * Obtiene el token
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}