'use client';

import { useTranslations } from 'next-intl';
import { Product } from '@/types/SliderTypes';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import Image from 'next/image';
import UniqueShape from '@/components/icons/UniqueShape';
import classNames from 'classnames';
import styles from './styles/Unique.module.scss';

export const Unique = ({ products }: { product: Product }) => {
  const t = useTranslations();

  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1 }));
  };

  const product = products[0];
  if (!product) return null;
  const { id, name, price } = products;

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
