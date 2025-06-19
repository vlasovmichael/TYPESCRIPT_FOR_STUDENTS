'use client';

import { use } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { notFound } from 'next/navigation';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { useTranslations } from 'next-intl';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import StarRating from '@/components/StarRating/StarRating';
import Tabs from '@/components/Tabs/Tabs';
import { ProductDescription } from '@/lib/data';
import { Product } from '@/types/SliderTypes';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import Spinner from '@/components/Spinner/Spinner';
import styles from './ProductItem.module.scss';
import classNames from 'classnames';

type Props = {
  product: Product;
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

const AMOUNT_OF_SLIDES = 4;

export const ProductPage = ({ params }: Props) => {
  const t = useTranslations();

  const resolvedParams = use(params);
  const { products, loading, error } = useProducts();

  const product: Product | undefined = products.find(
    (p) => p.id === resolvedParams.id,
  );

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1, imageSet }));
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

  const { id, name, price, imageSet } = product;

  const featuredProducts = filterProductsByCategory(products, [
    product.category,
  ]);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <div className={styles.ProductItem}>
      <div className="container mx-auto">
        <div className={styles.ProductItem__sliders}>
          <SliderWithPagination
            items={[product]}
            loading={loading}
            variant="vertical"
          />
          <div className={styles.ProductItem__main}>
            <h3 className={styles.ProductItem__title}>{product.name}</h3>
            <div className={styles.ProductItem__rating}>
              <StarRating value={product.rating.value} />
            </div>
            <div className={styles.ProductItem__prices}>
              <span className={styles.ProductItem__price}>
                <CurrencyPrice price={product.price} />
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
        <div className="container mx-auto">
          <Tabs tabs={ProductDescription} />
        </div>
      </section>
      <section className={styles.RelatedSection}>
        <div className="container mx-auto">
          <h3>{t('relatedProducts')}</h3>
          <SliderWithPagination
            items={productsToRender}
            loading={loading}
            variant="default"
            useSlider={false}
          />
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
