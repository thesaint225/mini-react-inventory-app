import type { ProductsListProps } from '../Types/types';
import ProductItem from './ProductItem';

export default function ProductsList({ products, loading }: ProductsListProps) {
  if (loading) {
    return <div>Loading products...</div>;
  }
  if (products.length === 0) {
    return <div>No products available.</div>;
  }
  return (
    <div className='products-list'>
      <h2>
        {products.length} Product{products.length !== 1 ? 's' : ''} Found
      </h2>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className='product-grid'>
          {products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
