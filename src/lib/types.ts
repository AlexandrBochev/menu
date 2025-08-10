export type CategoryType = 'all' | 'breakfast' | 'lunch' | 'shakes' | string;

export type MenuType = {
  id: number;
  title: string;
  category: CategoryType;
  price: number;
  img: string;
  desc: string;
}
