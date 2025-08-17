import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Api } from '../../../core/api';

@Component({
  selector: 'app-service-grid',
  imports: [CommonModule],
  templateUrl: './service-grid.html',
  styleUrl: './service-grid.scss'
})
export class ServiceGrid implements OnInit{
  services: any[] = [];

  // El constructor inyecta el servicio de la API
  constructor(private api: Api) { }

  ngOnInit(): void {
    this.api.getServices().subscribe(
      (data) => {
        this.services = data;
      },
      (error) => {
        console.error('Error al obtener los servicios:', error);
      }
    );
  }
}