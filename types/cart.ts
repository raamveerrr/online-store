export interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  size?: string;
  product: {
    id: string;
    title: string;
    price: number;
    compare_at_price?: number;
    image?: string;
  };
}

export interface Product {
  id: string;
  title: string;
  price: number;
  compare_at_price?: number;
  description?: string;
  images?: string[];
  sizes?: string[];
}
