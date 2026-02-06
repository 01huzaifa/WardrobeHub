export type Category = 
  // Men
  | 'Polos' | 'T-Shirts' | 'Shirts' | 'Jeans' | 'Cotton Pants'
  // Women  
  | 'Girl Ethnic Wear' | 'Women Western Wear' | 'Tops' | 'Lower' | 'Legging' | 'Jegging';
export type Gender = 'Men' | 'Women' | 'Kids';

export interface Product {
  id: string;
  name: string;
  category: Category;
  gender: Gender;
  tags: string[];
  price: number;
  description: string;
  image: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface Slide {
  id: string;
  url: string;
  alt: string;
}

export type ViewMode = 'store' | 'admin';