import type { StatisticsProps } from '../Types/types';

export default function Statistics({
  totalPrice,
  atLeastOneInStock,
  allInStock,
  productCount,
}: StatisticsProps) {
  return (
    <div className='statistics'>
      <h2>Statistics</h2>
      <p>Total Products: {productCount}</p>
      <p>Total Price: ${totalPrice.toFixed(2)}</p>
      <p>At Least One In Stock: {atLeastOneInStock ? 'Yes' : 'No'}</p>
      <p>All In Stock: {allInStock ? 'Yes' : 'No'}</p>
    </div>
  );
}
