import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Api } from '../../core/api';
import { FormsModule } from '@angular/forms';
import { Carrito } from '../../services/carrito';

@Component({
  selector: 'app-catalogo',
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss'
})
export class Catalogo implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  searchTerm: string = '';

  constructor(private api: Api, private carrito: Carrito){ }

  //Funcion para traer los libros de la api
  ngOnInit(): void {
    this.api.getLibros().subscribe(
      (libros) => {
        this.books = libros;
        this.filteredBooks = libros;
      },
      (error) => {
        console.error('Error al obtener los libros:', error);
      }
    );
  }

  //Funcion para añadir un libro al carrito
  addToCart(book: any): void {
    this.carrito.addToCart(book);
    alert(`"${book.titulo}" ha sido añadido al carrito.`);
  }

  //Filtro de busqueda del panel lateral
  filterBooks(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredBooks = this.books.filter(book =>
      book.titulo.toLowerCase().includes(term) ||
      book.autor.toLowerCase().includes(term)
    );
  }
}
