import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../../productos/models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
  port: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  private _items = signal<CartItem[]>([]);
  readonly items = this._items.asReadonly();

  readonly total = computed(() =>
    this._items().reduce(
      (acc, i) => acc + i.product.price.final * i.quantity,
      0
    )
  );

  add(item: CartItem) {
    this._items.update(items => [...items, item]);
  }

  remove(index: number) {
    this._items.update(items => items.filter((_, i) => i !== index));
  }

  clear() {
    this._items.set([]);
  }
}
