import { Product } from "../../productos/models/product.model";

export interface CartItem {
  product: Product;
  quantity: number;
  port: string;
}
