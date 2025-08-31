import ProductsList from './ProductsList';
import UseProduct from '../UseHook/UseProduct';
import FilterController from './FilterController';
import Statistics from './statistics';

export default function Products() {
  const {
    products,
    loading,
    categories,
    sortBy,
    inStock,
    searchTerm,
    totalPrice,
    atLeastOneInStock,
    allInStock,
    ProductCount, // Note: Changed from productCount to ProductCount
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    setInStock,
    setSortBy,
  } = UseProduct();
  return (
    <div className='products-container '>
      <h1>Products Inventory</h1>
      <FilterController
        categories={categories}
        selectedCategory={selectedCategory} // ✅ a string
        onCategoryChange={setSelectedCategory} // ✅ the function
        inStock={inStock}
        onInStockChange={setInStock}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
      <Statistics
        totalPrice={totalPrice}
        atLeastOneInStock={atLeastOneInStock}
        allInStock={allInStock}
        productCount={ProductCount} // Note: Changed from productCount to ProductCount
      />
      <ProductsList products={products} loading={loading} />
    </div>
  );
}
