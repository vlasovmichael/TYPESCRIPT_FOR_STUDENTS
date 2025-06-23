'use client';

import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';

import { SliderWithPagination } from '@/components/Slider/Slider';

const AMOUNT_OF_SLIDES = 3;

export default function Hero() {
  const { products, loading } = useProducts();

  const audioProducts = filterProductsByCategory(products, ['Audio Equipment']);
  const productsToRender = audioProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <section className="p-8">
      <SliderWithPagination
        items={productsToRender}
        loading={loading}
        variant="imageOnly"
      />
    </section>
  );
}
