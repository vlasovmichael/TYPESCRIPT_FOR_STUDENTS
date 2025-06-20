'use client";';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';
import StarRating from '@/components/StarRating/StarRating';
import CartIcon from '@/components/icons/CartIcon';
import FavouriteIcon from '@/components/icons/FavouriteIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { useProducts } from '@/hooks/useProducts';
import styles from '@/app/[locale]/products/styles/Products.module.scss';

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale();
  const dispatch = useDispatch();
  const { loading } = useProducts();

  const { id, name, price, imageSet } = product;

  const handleAddToCart = () => {
    dispatch(addToCart({ id, name, price, quantity: 1, imageSet }));
  };

  return (
    <li className={styles.Products__item}>
      <PhotoProvider>
        <Link
          href={`/${locale}/product/${product.id}`}
          className={styles.Products__image}
        >
          {/* {loading ? (
            <div>loading</div>
          ) : (
            
          )} */}
          <Image
            src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
            className={styles.Products__img}
            alt={product.name}
            width={288}
            height={200}
            loading="lazy"
          />
        </Link>
        <div className={styles.Products__content}>
          <header className={styles.Products__header}>
            <Link
              href={`/${locale}/product/${product.id}`}
              aria-label={product.name}
              className={styles.Products__title}
            >
              <div className={styles.Products__subtitle}>{product.name}</div>
            </Link>
            <div className={styles.Products__rating}>
              <StarRating value={product.rating.value} />
            </div>
          </header>
          <div className={styles.Products__prices}>
            <span className={styles.Products__price}>
              <CurrencyPrice price={product.price} />
            </span>
            <span className={styles.Products__price_old}>
              <CurrencyPrice price={product.wasPrice} />
            </span>
          </div>
          <p className={styles.Products__description}>{product.description}</p>
          <div className={styles.Products__buttons}>
            <button
              onClick={handleAddToCart}
              aria-label="Cart Icon"
              className={styles.Products__button}
            >
              <CartIcon />
            </button>
            <button
              aria-label="Favourite Icon"
              className={styles.Products__button}
            >
              <FavouriteIcon />
            </button>
            <PhotoView src={getSafeImageUrl(product.thumbnail)}>
              <button
                aria-label="Zoom Icon"
                className={styles.Products__button}
              >
                <ZoomIcon />
              </button>
            </PhotoView>
          </div>
        </div>
      </PhotoProvider>
    </li>
  );
}
