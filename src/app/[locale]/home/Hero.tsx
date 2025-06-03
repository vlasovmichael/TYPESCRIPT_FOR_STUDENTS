'use client';

import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/SliderWithPagination/SliderWithPagination';

export default function Hero() {
  const { products, loading } = useProducts();

  const audioProducts = filterProductsByCategory(products, ['Audio Equipment']);
  const productsToRender = audioProducts.slice(0, 4);

  return (
    <section className="p-8">
      <SliderWithPagination
        items={productsToRender}
        loading={loading}
        slidesPerView={1}
      />
    </section>
  );
}
