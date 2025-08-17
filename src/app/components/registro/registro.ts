import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.scss']
})
export class Registro implements OnInit {

  userData = {
    nombre: '',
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

    this.auth.register(this.userData).subscribe({
      next: (response) => {
        this.successMessage = '¡Registro exitoso! Redirigiendo a inicio de sesión...';
        console.log('Registro exitoso:', response);
        
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000); 
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Error en el registro. Por favor, inténtalo de nuevo.';
        console.error('Error de registro:', err);
      }
    });
  }
}
