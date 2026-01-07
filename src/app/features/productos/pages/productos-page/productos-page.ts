import { Component,  } from '@angular/core';
import { Product } from '../../models/product.model';
import { AddToCartPayload, ProductCard } from '../../components/product-card/product-card';
import { TitleCasePipe } from '@angular/common';
import { ProductCategory } from '../../models/product-category.enum';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-productos-page',
  imports: [ProductCard, TitleCasePipe, ReactiveFormsModule],
  templateUrl: './productos-page.html',
  styleUrl: './productos-page.css',
})
export class ProductosPage {



searchControl = new FormControl('', { nonNullable: true });
private searchTerm = '';

constructor() {
  this.searchControl.valueChanges
    .pipe(
      debounceTime(250),
      distinctUntilChanged(),
      takeUntilDestroyed()
    )
    .subscribe(value => {
      this.searchTerm = value.trim().toLowerCase();
    });
}

onSubmitSearch(event: Event) {
  // evita refresh del form
  event.preventDefault();
  // ya filtra solo con el debounce; el botón queda como UI
}

  ProductCategory = ProductCategory;

  selectedCategory: ProductCategory = ProductCategory.REFRIGERACION;

  products: Product[] = [
    {
      id: '1',
      name: 'Refrigerador Industrial',
      brand: 'LG',
      sku: 'REF-001',
      description:'Refrigerador French Door con tecnología Smart Inverter, dispensador de agua y hielo, 650 litros. Eficiencia energética A++',
      category: ProductCategory.REFRIGERACION,
      badge: 'oferta',
      label: 'OFERTA',
      price: {
        normal: 1200,
        final: 950,
        discountPercentage: 20
      },
      providers: [{ name: 'Proveedor A' }]
    },
    {
      id: '1',
      name: 'Refrigerador 02',
      brand: 'LG',
      sku: 'REF-001',
      description:'Refrigerador French Door con tecnología Smart Inverter, dispensador de agua y hielo, 650 litros. Eficiencia energética A++',
      category: ProductCategory.REFRIGERACION,
      badge: 'oferta',
      label: 'OFERTA',
      price: {
        normal: 1200,
        final: 950,
        discountPercentage: 20
      },
      providers: [{ name: 'Proveedor A' }]
    },
    {
      id: '1',
      name: 'Refrigerador Industrial',
      brand: 'LG',
      sku: 'REF-001',
      description:'Refrigerador French Door con tecnología Smart Inverter, dispensador de agua y hielo, 650 litros. Eficiencia energética A++',
      category: ProductCategory.REFRIGERACION,
      badge: 'oferta',
      label: 'OFERTA',
      price: {
        normal: 1200,
        final: 950,
        discountPercentage: 20
      },
      providers: [{ name: 'Proveedor A' }]
    },
    {
      id: '1',
      name: 'Refrigerador Industrial',
      brand: 'LG',
      sku: 'REF-001',
      description:'Refrigerador French Door con tecnología Smart Inverter, dispensador de agua y hielo, 650 litros. Eficiencia energética A++',
      category: ProductCategory.REFRIGERACION,
      badge: 'oferta',
      label: 'OFERTA',
      price: {
        normal: 1200,
        final: 950,
        discountPercentage: 20
      },
      providers: [{ name: 'Proveedor A' }]
    },
    {
      id: '2',
      name: 'Parrilla Profesional',
      brand: 'Weber',
      sku: 'PAR-001',
      description: 'Uso industrial',
      category: ProductCategory.PARRILLAS,
      badge: 'nuevo',
      label: 'NUEVO',
      price: {
        normal: 1500,
        final: 1500
      },
      providers: [{ name: 'Proveedor B' }]
    },
    {
      id: '1',
      name: 'Refrigerador Industrial',
      brand: 'LG',
      sku: 'REF-001',
      description: 'Alta eficiencia',
      category: ProductCategory.COCINA,
      badge: 'oferta',
      label: 'OFERTA',
      price: {
        normal: 1200,
        final: 950,
        discountPercentage: 20
      },
      providers: [{ name: 'Proveedor A' },
          { name: 'Proveedor B' }
      ]
    },
    {
      id: '2',
      name: 'Parrilla Profesional',
      brand: 'Weber',
      sku: 'PAR-001',
      description: 'Uso industrial',
      category: ProductCategory.HORNOS,
      badge: 'nuevo',
      label: 'NUEVO',
      price: {
        normal: 1500,
        final: 1500
      },
      providers: [{ name: 'Proveedor B' }]
    }
  ];

get filteredProducts(): Product[] {
  const q = this.searchTerm;

  return this.products
    .filter(p => p.category === this.selectedCategory)
    .filter(p => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });
}

  changeCategory(category: ProductCategory) {
    this.selectedCategory = category;
  }

  onAddToCart(product: AddToCartPayload) {
    console.log('Agregar al carrito:', product);

  }
}
