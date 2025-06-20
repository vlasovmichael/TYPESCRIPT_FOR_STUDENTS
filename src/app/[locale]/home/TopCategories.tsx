'use client';

import { useTranslations } from 'next-intl';
import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import styles from './styles/TopCategories.module.scss';

const AMOUNT_OF_SLIDES = 12;

export const TopCategories = () => {
  const { products, loading } = useProducts();
  const t = useTranslations();

  const categories = ['Laptops', 'Smartphones', 'Tablets', 'Audio Equipment'];
  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <section className={styles.TopCategories}>
      <div className="container mx-auto">
        <h2 className="text-center">{t('TopCategories')}</h2>
        <SliderWithPagination
          items={productsToRender}
          loading={loading}
          slidesPerView={4}
          variant={SLIDER_VARIANT_ENUM.CATEGORY_ONLY}
        />
      </div>
    </section>
  );
};

export default TopCategories;
