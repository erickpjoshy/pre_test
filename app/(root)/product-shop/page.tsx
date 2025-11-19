import { Suspense } from 'react';
import ProductFilter from './ProductFilter';

export default function ProductFilterContainer() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductFilter />
    </Suspense>
  );
}
