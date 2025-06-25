'use client';

import { use } from 'react';
import { useDispatch } from 'react-redux';
import { notFound } from 'next/navigation';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { useTranslations } from 'next-intl';
import { ProductDescription } from '@/lib/data';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import StarRating from '@/components/StarRating/StarRating';
import Spinner from '@/components/Spinner/Spinner';
import Tabs from '@/components/Tabs/Tabs';
import { useProducts } from '@/hooks/useProducts';
import { Product } from '@/types/SliderTypes';
import { addToCart } from '@/store/slices/cartSlice';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import styles from './ProductItem.module.scss';
import classNames from 'classnames';

const AMOUNT_OF_SLIDES = 4;

export default function Page({ params }: { params: any }) {
  const t = useTranslations('ProductDescription');
  const resolvedParams = use(params);
  const getProductDescription = ProductDescription(t);
  if (
    !resolvedParams ||
    typeof resolvedParams !== 'object' ||
    !('id' in resolvedParams)
  ) {
    return notFound();
  }
  const { id } = resolvedParams as { id: string };

  const { products, loading, error } = useProducts();
  const product: Product | undefined = products.find((p) => p.id === id);
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, imageSet }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-150">
        <Spinner />
      </div>
    );
  }
  if (error) return <p>Something went wrong</p>;
  if (!product) return notFound();

  const { name, price, imageSet } = product;

  const featuredProducts = filterProductsByCategory(products, [
    product.category,
  ]);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <main className={styles.ProductItem}>
      <div className="custom-container">
        <div className={styles.ProductItem__sliders}>
          <SliderWithPagination
            items={[product]}
            loading={loading}
            variant={SLIDER_VARIANT_ENUM.VERTICAL}
          />
          <div className={styles.ProductItem__main}>
            <h3 className={styles.ProductItem__title}>{name}</h3>
            <div className={styles.ProductItem__rating}>
              <StarRating value={product.rating.value} />
            </div>
            <div className={styles.ProductItem__prices}>
              <span className={styles.ProductItem__price}>
                <CurrencyPrice price={price} />
              </span>
              <span className={styles.ProductItem__price_old}>
                <CurrencyPrice price={product.wasPrice} />
              </span>
            </div>
            <p className={styles.ProductItem__description}>
              {product.description}
            </p>
            <button
              onClick={handleAdd}
              className={classNames(styles.ProductItem__button, 'btn')}
            >
              {t('addToCart')}
            </button>
          </div>
        </div>
      </div>

      <section className={styles.TabsSection}>
        <div className="custom-container">
          <Tabs tabs={getProductDescription} />
        </div>
      </section>

      <section className={styles.RelatedSection}>
        <div className="custom-container">
          <h3>{t('relatedProducts')}</h3>
          <SliderWithPagination
            items={productsToRender}
            loading={loading}
            variant={SLIDER_VARIANT_ENUM.DEFAULT}
            useSlider={false}
          />
        </div>
      </section>
    </main>
  );
}
