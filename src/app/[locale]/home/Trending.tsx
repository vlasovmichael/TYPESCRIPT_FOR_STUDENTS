'use client';

import { useTranslations } from 'next-intl';
import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import { CATEGORIES_ENUM } from '@/types/CategoriesTypes';
import styles from './styles/Trending.module.scss';

const PRODUCTS_SLICE_END = 4;

export const Trending = () => {
  const { products, loading } = useProducts();
  const t = useTranslations();

  const categories = [
    CATEGORIES_ENUM.WEARABLE_TECHNOLOGY,
    CATEGORIES_ENUM.MOBILE_PHONES,
    CATEGORIES_ENUM.SMART_HOME_DEVICES,
    CATEGORIES_ENUM.GAMING_CONSOLES,
  ];

  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, PRODUCTS_SLICE_END);

  return (
    <section className={styles.Trending}>
      <div className="container mx-auto">
        <h2 className="text-center">{t('TrendingProducts')}</h2>

        <SliderWithPagination
          items={productsToRender}
          loading={loading}
          variant={SLIDER_VARIANT_ENUM.DEFAULT_WITH_OLD_PRICE}
          slidesPerView={4}
          useSlider={false}
        />
      </div>
    </section>
  );
};

export default Trending;
