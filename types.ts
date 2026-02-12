
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Drinks' | 'Mains' | 'Desserts';
  image: string;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  image?: string;
  date: string;
}

export enum ViewState {
  HOME = 'home',
  FULL_MENU = 'full_menu'
}
