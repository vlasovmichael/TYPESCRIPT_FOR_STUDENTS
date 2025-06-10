'use client';

import { useTranslations } from 'next-intl';

import { useProducts } from '@/hooks/useProducts';

import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';

const PRODUCTS_SLICE_END = 4;

export const Trending = () => {
  const { products, loading } = useProducts();
  const t = useTranslations();

  const categories = [
    'Wearable Technology',
    'Mobile Phones',
    'Smart Home Devices',
    'Gaming Consoles',
  ];

  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, PRODUCTS_SLICE_END);

  return (
    <section className="p-8">
      <h2 className="text-center mb-8">{t('TrendingProducts')}</h2>

      <SliderWithPagination
        items={productsToRender}
        loading={loading}
        variant="defaultWithOldPrice"
        useSlider={false}
      />
    </section>
  );
};

export default Trending;
