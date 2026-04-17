export interface Product {
  id: string;
  name: string;
  flavor: string;
  price: number;
  image: string;
  description: string;
  category: 'original' | 'ultra' | 'juice' | 'reign';
  isNew?: boolean;
  isBestseller?: boolean;
  bundlePrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Athlete {
  id: string;
  name: string;
  sport: string;
  image: string;
  bio: string;
}
