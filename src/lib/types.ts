
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: 'Coffee' | 'Tea' | 'Spices';
  image: string;
  gallery: string[];
  rating: number;
  reviewsCount: number;
  ingredients: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
