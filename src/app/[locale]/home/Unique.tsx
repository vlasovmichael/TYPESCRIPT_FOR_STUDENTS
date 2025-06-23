'use client';

import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import Image from 'next/image';
import UniqueShape from '@/components/icons/UniqueShape';
import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { CATEGORIES_ENUM } from '@/types/CategoriesTypes';
import classNames from 'classnames';
import styles from './styles/Unique.module.scss';

const AMOUNT_OF_SLIDES = 1;

export const Unique = () => {
  const { products } = useProducts();
  const categories = [
    CATEGORIES_ENUM.LAPTOPS,
    CATEGORIES_ENUM.SMARTPHONES,
    CATEGORIES_ENUM.TABLETS,
    CATEGORIES_ENUM.AUDIO_EQUIPMENT,
  ];
  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);
  const t = useTranslations();

  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, imageSet }));
  };

  const product = productsToRender[0];
  if (!product) return null;
  const { id, name, price, imageSet } = product;

  return (
    <section className={styles.Unique}>
      <div
        className={classNames(styles.Unique__container, 'container mx-auto')}
      >
        <div className={styles.Unique__image}>
          <UniqueShape className={styles.Unique__shape} />
          <Image
            src="/assets/unique-image.png"
            className={styles.Unique__img}
            alt="unique-image"
            width={387}
            height={286}
          />
        </div>
        <div className={styles.Unique__content}>
          <h3 className={styles.Unique__header}>{t('uniqueHeader')}</h3>
          <ul>
            <li>{t('uniqueListOne')}</li>
            <li>{t('uniqueListTwo')}</li>
            <li>{t('uniqueListThree')}</li>
          </ul>
          <footer className={styles.Unique__footer}>
            <button
              onClick={handleAdd}
              className={classNames(styles.Unique__btn, 'btn')}
            >
              {t('addToCart')}
            </button>
            <div className={styles.Unique__info}>
              <span className={styles.Unique__name}>{product.name}</span>
              <span className={styles.Unique__price}>
                <CurrencyPrice price={product.price} />
              </span>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Unique;
