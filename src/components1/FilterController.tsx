import type { FilterControlsProps, SortBy } from '../Types/types';

export default function FilterController({
  categories,
  selectedCategory,
  onCategoryChange,
  inStock,
  onInStockChange,
  sortBy,
  searchTerm,
  onSearchTermChange,
  onSortByChange,
}: FilterControlsProps) {
  return (
    <div className='filter-controls'>
      <input
        type='text'
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
        placeholder='Search products...'
        className='search-input'
      />
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className='category-select'
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <label className='checkbox-label'>
        <input
          type='checkbox'
          checked={inStock}
          onChange={(e) => onInStockChange(e.target.checked)}
        />
        In Stock Only
      </label>
      <select
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value as SortBy)}
        className='sort-select'
      >
        <option value='default'>Default Order</option>
        <option value='price-asc'>Price:Low to High</option>
        <option value='price-desc'>Price:High to low </option>
        <option value='alphabetical'>Name (A–Z)</option>
      </select>
    </div>
  );
}
