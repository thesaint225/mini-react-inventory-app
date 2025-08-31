export type Categories = 'Electronics' | 'Grocery' | 'Fashion';
export type SortBy = 'price-asc' | 'price-desc' | 'alphabetical' | 'default';
export type StockStatus = 'inStock' | 'outOfStock';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Categories;
  inStock: boolean;
}

export interface FilterControlsProps {
  searchTerm: string;
  categories: string[];
  inStock: boolean;
  sortBy: SortBy;
  selectedCategory: string;
  onSearchTermChange: (term: string) => void;
  onCategoryChange: (category: string) => void;
  onInStockChange: (inStock: boolean) => void;
  onSortByChange: (sortBy: SortBy) => void;
}

export interface StatisticsProps {
  totalPrice: number;
  atLeastOneInStock: boolean;
  allInStock: boolean;
  productCount: number;
}

export interface ProductsListProps {
  products: Product[];
  loading: boolean;
}

export interface ProductItemProps {
  product: Product;
}
