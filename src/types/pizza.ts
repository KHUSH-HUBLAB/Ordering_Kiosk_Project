export interface Pizza {
  id: number;
  name: string;
  description: string;
  image: string;
  basePrice: number;
}

export interface CartItem {
  id: string;
  pizza: Pizza;
  size: string;
  toppings: string[];
  price: number;
}