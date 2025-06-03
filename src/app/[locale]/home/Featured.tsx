'use client';

import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/SliderWithPagination/SliderWithPagination';

export default function Hero() {
  const { products, loading } = useProducts();

  const categories = ['Laptops'];

  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, 12);

  return (
    <section className="p-8">
      <SliderWithPagination
        items={productsToRender}
        loading={loading}
        slidesPerView={4}
        // variant="single"
        options={{
          category: true,
          price: true,
          code: true,
        }}
      />
    </section>
  );
}
