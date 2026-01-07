import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CarritoModal } from '../carrito-modal/carrito-modal';



@Injectable({
  providedIn: 'root',
})
export class ModalService {

   constructor(private dialog: MatDialog) {}
  open() {
    this.dialog.open(CarritoModal, {
      width: '90vw',
      maxWidth: '1200px',
      panelClass: 'cart-modal'
    });
  }

  closeAll() {
    this.dialog.closeAll();
  }

}
