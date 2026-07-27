export type CategoryType = 'all' | 'burger' | 'pasta' | 'sando' | 'side' | 'drink';

export type BadgeType = 'popular' | 'representative' | 'new' | 'spicy' | 'soldout';

export interface MenuOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuOptionGroup {
  id: string;
  name: string;
  required: boolean;
  minSelect?: number;
  maxSelect?: number;
  options: MenuOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  englishName: string;
  category: CategoryType;
  price: number;
  description: string;
  image: string;
  badges?: BadgeType[];
  isPopular?: boolean;
  isRepresentative?: boolean;
  isNew?: boolean;
  isSoldOut?: boolean;
  preparationTime: number; // in minutes
  optionGroups?: MenuOptionGroup[];
  allergens?: string[];
  ingredients?: string[];
}
