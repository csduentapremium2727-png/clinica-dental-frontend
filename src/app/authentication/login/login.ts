// src/app/authentication/login/login.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AutenticacionService } from '../../services/autenticacion.service';

// 1. IMPORTA ESTOS MÓDULOS
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  
  // 2. AÑADE ESTAS LÍNEAS
  standalone: true,
  imports: [
    CommonModule, // Necesario para *ngIf
    FormsModule   // Necesario para [(ngModel)], (ngSubmit) y #loginForm
  ]
})
export class LoginComponent { 

  documentoIdentidad: string = '';
  password: string = '';
  errorLogin: boolean = false;

  constructor(
    private authService: AutenticacionService,
    private router: Router
  ) { }

  onLogin(): void {
    this.errorLogin = false;
    const credenciales = {
      documentoIdentidad: this.documentoIdentidad,
      password: this.password
    };

    this.authService.login(credenciales).subscribe({
      next: (respuesta) => {
        console.log('Login exitoso:', respuesta);
        this.router.navigate(['/dashboard']); 
      },
      error: (err) => {
        console.error('Error en el login:', err);
        this.errorLogin = true;
      }
    });
  }
}