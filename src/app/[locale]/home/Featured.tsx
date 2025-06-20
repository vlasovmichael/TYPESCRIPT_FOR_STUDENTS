'use client';

import { useTranslations } from 'next-intl';
import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import styles from './styles/Featured.module.scss';

const AMOUNT_OF_SLIDES = 16;

export const Featured = () => {
  const { products, loading } = useProducts();
  const t = useTranslations();

  const categories = ['Laptops', 'Smartphones', 'Tablets', 'Audio Equipment'];
  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <section className={styles.Featured}>
      <div className="container mx-auto">
        <h2 className="text-h2 text-grey-3 font-bold text-center mb-8">
          {t('featuredProducts')}
        </h2>

        <SliderWithPagination
          items={productsToRender}
          loading={loading}
          slidesPerView={4}
          variant={SLIDER_VARIANT_ENUM.DEFAULT}
        />
      </div>
    </section>
  );
};

export default Featured;
