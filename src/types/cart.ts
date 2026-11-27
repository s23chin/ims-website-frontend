export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt: string;
}

export interface ProductsResponse {
  success: boolean;
  data: Product[];
}

export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
  product: Product;
}

export interface Cart {
  id: number;
  userId: number;
  createdAt: string;
  items: CartItem[];
}

export interface CartResponse {
  success: boolean;
  message?: string;
  data: Cart;
}
export interface OrderResponse {
  success: boolean;
  message?: string;
  data: unknown;
}