import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface CartItem {
  book: any;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Carrito {
  
  private items: CartItem[] = [];
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.items);

  constructor() { }

  addToCart(libro: any) {
    const existingItem = this.items.find(item => item.book._id === libro._id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ book: libro, quantity: 1 });
    }
    this.itemsSubject.next(this.items);
  }

  getItems(): Observable<CartItem[]> {
    return this.itemsSubject.asObservable();
  }

  removeItem(itemToRemove: CartItem){
    this.items = this.items.filter(item => item.book._id !== itemToRemove.book._id);
    this.itemsSubject.next(this.items);
  }

  clearCart() {
    this.items = [];
    this.itemsSubject.next(this.items);
  }

  updateQuantity(item: CartItem, quantity: number) {
    const existingItem = this.items.find(i => i.book._id === item.book._id);
    if (existingItem && quantity > 0) {
      existingItem.quantity = quantity;
    } else if (existingItem && quantity === 0) {
      this.removeItem(existingItem);
    }
    this.itemsSubject.next(this.items);
  }

  calculateCartTotal(): number {
    return this.items.reduce((acc, item) => acc + (item.book.price * item.quantity), 0);
  }
}
