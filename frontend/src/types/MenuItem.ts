
export type MenuCategory =
  | "Starters"
  | "Burgers"
  | "Mains"
  | "Dessert"
  | "Beverages"
  | "Alcohols";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular: boolean;
  available: boolean;
}
