import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carrito } from '../../services/carrito';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-carrito-component',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './carrito-component.html',
  styleUrl: './carrito-component.scss'
})
export class CarritoComponent implements OnInit {
  cartItems: any[] = [];
  subtotal: number = 0;
  total: number = 0;
  
  taxRate: number = 0.19;

  constructor(public carritoService: Carrito) { }

  ngOnInit(): void {
    this.carritoService.getItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotals();
    });
  }

  removeItem(itemToRemove: any): void {
    this.carritoService.removeItem(itemToRemove);
  }

  updateQuantity(item: any, quantity: number): void {
    if (quantity >= 1) {
      this.carritoService.updateQuantity(item, quantity);
    }
  }

  calculateTotals(): void {
    this.subtotal = this.cartItems.reduce((acc, item) => acc + (item.book.price * item.quantity), 0);
    const tax = this.subtotal * this.taxRate;
    this.total = this.subtotal + tax;
  }

  trackByItemId(index: number, item: any): string {
    return item.book._id;
  }

}
