
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  secondaryImage?: string;
  category: 'Loafers' | 'Boots' | 'Oxford' | 'Casual' | 'Heels' | 'Sandals';
  sizes: number[];
  color: string;
  highlights?: string[];
}

export interface CartItem extends Product {
  selectedSize: number;
  quantity: number;
}
