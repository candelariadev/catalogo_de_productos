import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-carrito-modal',
  imports: [
    MatTableModule,
    MatButtonModule,
    CurrencyPipe
  ],
  templateUrl: './carrito-modal.html',
  styleUrl: './carrito-modal.css',
})
export class CarritoModal {
  readonly cart = inject(CartService);

  readonly displayedColumns = [
    'product',
    'quantity',
    'port',
    'unitPrice',
    'total',
    'actions'
  ];
}
