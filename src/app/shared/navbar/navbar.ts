import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Carrito } from '../../services/carrito';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar implements OnInit{
  cartItems: any[] = [];
  totalItems: number = 0;
  isLoggedIn: boolean = false;

  constructor(public carrito: Carrito, public auth: Auth, public router: Router) { }

  ngOnInit(): void {
    this.auth.isLoggedIn().subscribe(status => {
      this.isLoggedIn = status;
  });

  this.carrito.getItems().subscribe(items => {
      this.cartItems = items;
      this.totalItems = this.cartItems.reduce((total, item) => total + item.quantity, 0);
    });
}

  removeItem(itemToRemove: any): void {
    this.carrito.removeItem(itemToRemove);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
