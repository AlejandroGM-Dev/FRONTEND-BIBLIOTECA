import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth'; 
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login implements OnInit {
  credentials = {
    correo: '',
    password: ''
  };

  errorMessage: string = '';
  successMessage: string = '';

  constructor(private auth: Auth, private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.auth.login(this.credentials).subscribe({
      next: (response) => {
        this.successMessage = '¡Inicio de sesión exitoso! Redirigiendo...';
        console.log('Login exitoso:', response);

        this.router.navigate(['/']);
      },
      error: (error) => {
        this.errorMessage = error.error.message || 'Error al iniciar sesión. Por favor, revisa tus credenciales.';
        console.error('Error de login:', error);
      }
    });
  }
}
