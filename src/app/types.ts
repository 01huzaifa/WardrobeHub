export type Gender = 'Men' | 'Women' | 'Kids';

export type Category = 
  | 'Polos' 
  | 'T-Shirts' 
  | 'Shirts' 
  | 'Jeans' 
  | 'Cotton Pants'
  | 'Girl Ethnic Wear'
  | 'Women Western Wear'
  | 'Tops'
  | 'Bottoms'
  | 'Lower'
  | 'Legging'
  | 'Jegging';

export interface Product {
  id: string;
  name: string;
  category: Category;
  gender: Gender;
  tags: string[];
  price: number;
  description: string;
  image: string;
  images?: string[]; // Support for multiple images
  sizes: string[];
  colors: string[];
  inStock: boolean;
  isFeatured?: boolean;
}

export interface Slide {
  id: string;
  url: string;
  alt: string;
}
