import React from 'react';
import ProductDeatil from './ProductDeatil';
interface PageProps {
  params: Promise<{
    product_slug: string;
  }>;
}
export default async function ProductDetailContainer({ params }: PageProps) {
  const { product_slug } = await params;
  return (
    <div>
      <ProductDeatil product_slug={product_slug} />
    </div>
  );
}
