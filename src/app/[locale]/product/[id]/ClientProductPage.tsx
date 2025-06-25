'use client';

import { useDispatch } from 'react-redux';
import { notFound, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Spinner from '@/components/Spinner/Spinner';
import { useProducts } from '@/hooks/useProducts';
import { addToCart } from '@/store/slices/cartSlice';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { ProductDescription } from '@/lib/data';
import { SliderWithPagination } from '@/components/Slider/Slider';
import StarRating from '@/components/StarRating/StarRating';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import Tabs from '@/components/Tabs/Tabs';
import styles from './ProductItem.module.scss';
import classNames from 'classnames';

const AMOUNT_OF_SLIDES = 4;

export default function ProductPage() {
  const t = useTranslations('ProductDescription');
  const { id } = useParams<{ id: string }>();
  const { products, loading, error } = useProducts();
  const dispatch = useDispatch();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-150">
        <Spinner />
      </div>
    );
  }
  if (error) {
    return <p>Something went wrong</p>;
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return notFound();
  }

  const { name, price, wasPrice, imageSet, rating, description, category } =
    product;

  const handleAdd = () =>
    dispatch(
      addToCart({
        id,
        name,
        price,
        imageSet,
      }),
    );

  const productsToRender = filterProductsByCategory(products, [category])
    .filter((p) => p.id !== id)
    .slice(0, AMOUNT_OF_SLIDES);

  const tabs = ProductDescription(t);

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
              <StarRating value={rating.value} />
            </div>
            <div className={styles.ProductItem__prices}>
              <span className={styles.ProductItem__price}>
                <CurrencyPrice price={price} />
              </span>
              <span className={styles.ProductItem__price_old}>
                <CurrencyPrice price={wasPrice} />
              </span>
            </div>
            <p className={styles.ProductItem__description}>{description}</p>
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
          <Tabs tabs={tabs} />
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
