import type { ProductItemProps, StockStatus } from '../Types/types';

export default function ProductItem({ product }: ProductItemProps) {
  const status: StockStatus = product.inStock ? 'inStock' : 'outOfStock';
  return (
    <div className='product-item'>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p className={status}>
        {status === 'inStock' ? 'In Stock' : 'Out of Stock'}
      </p>
    </div>
  );
}
