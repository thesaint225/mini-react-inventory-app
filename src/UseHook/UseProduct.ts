import { useEffect, useState } from 'react';
import type { Product, SortBy } from '../Types/types';

export default function UseProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inStock, setInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortBy>('default');

  //   load products from an API or database
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate API call

        const data: Product[] = [
          {
            id: 1,
            name: 'Laptop',
            price: 999,
            category: 'Electronics',
            inStock: true,
          },
          {
            id: 2,
            name: 'Headphones',
            price: 199,
            category: 'Electronics',
            inStock: false,
          },
          {
            id: 3,
            name: 'Shoes',
            price: 79,
            category: 'Fashion',
            inStock: true,
          },
          {
            id: 4,
            name: 'Shirt',
            price: 49,
            category: 'Fashion',
            inStock: true,
          },
          {
            id: 5,
            name: 'Coffee',
            price: 15,
            category: 'Grocery',
            inStock: false,
          },
        ];
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []); // Empty dependency array to run only once on mount

  // Get unique categories from products

  const getCategories = (): string[] => {
    const categories = products.map((product) => product.category);
    return ['All', ...new Set(categories)];
  };

  //   filter and sort products
  const filteredAndSortedProducts = (): Product[] => {
    let filteredProducts = [...products];

    // Filter by search term
    if (searchTerm) {
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by stock status
    if (inStock) {
      filteredProducts = filteredProducts.filter((product) => product.inStock);
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'alphabetical':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break; // No sorting
    }

    return filteredProducts;
  };

  const totalPrice = (products: Product[]): number => {
    return products.reduce((sum, product) => sum + product.price, 0);
  };

  const get_All_in_stock = (products: Product[]): boolean => {
    return products.every((product) => product.inStock);
  };

  const get_at_least_one_in_stock = (products: Product[]): boolean => {
    return products.some((product) => product.inStock);
  };

  const get_Products_Count = (products: Product[]): number => {
    return products.length;
  };
  // Filter by stock status
  const filter_ByStock = (products: Product[], inStock: boolean): Product[] => {
    if (inStock) {
      return products.filter((product) => product.inStock === inStock);
    }
    return products;
  };
  return {
    products: filteredAndSortedProducts(),
    byStock: filter_ByStock(products, inStock),
    categories: getCategories(),
    totalPrice: totalPrice(products),
    atLeastOneInStock: get_at_least_one_in_stock(products),
    allInStock: get_All_in_stock(products),
    ProductCount: get_Products_Count(products),
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    inStock,
    setInStock,
    sortBy,
    setSortBy,
  };
}
