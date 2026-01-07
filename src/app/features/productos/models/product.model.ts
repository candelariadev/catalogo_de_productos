import { ProductCategory } from './product-category.enum';


export interface Product {
  id: string;
  name: string;
  category: ProductCategory;

  brand: string;
  sku: string;

  description: string;
  imageUrl?: string;

  badge: string;
  label: string;
  price: Price;
  providers: Provider[];

  stock?: number;
  minOrderQuantity?: number;

  createdAt?: Date;
  updatedAt?: Date;
}
export interface Price {
  normal: number;
  discountPercentage?: number;
  final: number;
}

export interface Provider {
  name: string;
  location?: string;
}
