import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { CarritoModal } from '../../../features/carrito/carrito-modal/carrito-modal';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import {MatBadgeModule} from '@angular/material/badge';


@Component({
  selector: 'app-navbar',
  imports: [MatIconModule, MatButtonModule, MatMenuModule, MatBadgeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  cartCount = 3;

  private dialog = inject(MatDialog);

  selectedLanguage = {
    code: 'ES',
    label: 'Español',
    flag: '🇪🇸'
  };

  languages = [
    { code: 'ES', label: 'Español', flag: '🇪🇸' },
    { code: 'EN', label: 'English', flag: '🇬🇧' },
    { code: 'PT', label: 'Português', flag: '🇵🇹' },
    { code: 'DE', label: 'Deutsch', flag: '🇩🇪' }
  ];

  selectLanguage(lang: any) {
    this.selectedLanguage = lang;
  }

  openCart() {
    this.dialog.open(CarritoModal, {
      width: '600px',
      maxWidth: '90vw',
      height: '80vh'

    });
  }



}
