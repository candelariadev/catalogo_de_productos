import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductCategory } from '../../models/product-category.enum';
import { Product } from '../../models/product.model';
import {  NgClass } from '@angular/common';



export type BadgeVariant = 'oferta' | 'nuevo' | 'profesional' | 'ahorro' | 'acero';

export type AddToCartPayload = {
  product: Product;
  quantity: number;
  port: string;
};



@Component({
  selector: 'app-product-card',
  imports: [NgClass, ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {


    ports: string[] = ['Valparaíso', 'San Antonio', 'Concepción'];

  quantityOptions: number[] = [50, 100, 150, 200];

  selectedPort: string = this.ports[0];
  selectedQuantity: number = this.quantityOptions[0];
  @Input({ required: true }) product!: Product;

  @Output() addToCart = new EventEmitter<AddToCartPayload>();



  selectQuantity(q: number) {
    this.selectedQuantity = q;
  }

  onPortChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedPort = value;
  }

  ProductCategory = ProductCategory;

  onAddToCart() {
    this.addToCart.emit({
      product: this.product,
      quantity: this.selectedQuantity,
      port: this.selectedPort,



    });
  }
  getIcon(category: ProductCategory): string {
    switch (category) {
      case ProductCategory.REFRIGERACION:
        return '❄️';
      case ProductCategory.COCINA:
        return '🔥';
      case ProductCategory.HORNOS:
        return '🍳';
      case ProductCategory.PARRILLAS:
        return '🥩';
      default:
        return '📦';
    }
  }
}
