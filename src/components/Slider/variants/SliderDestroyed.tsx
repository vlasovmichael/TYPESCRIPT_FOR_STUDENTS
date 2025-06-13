import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { CurrencyPrice } from '@/components/CurrencyPrice';

import Link from 'next/link';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';

import { Product } from '@/types/SliderTypes';

import { PhotoProvider, PhotoView } from 'react-photo-view';

import classNames from 'classnames';
import 'react-photo-view/dist/react-photo-view.css';
import styles from './styles/SliderDefault.module.scss';

import CartIcon from '@/components/icons/CartIcon';
import FavouriteIcon from '@/components/icons/FavouriteIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';

import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';

const SliderDefault = ({ product }: { product: Product }) => {
  const { locale, t } = useLocaleAndTranslations();
  const { id, name, price, activeIndex } = product;

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1 }));
  };

  return (
    <PhotoProvider>
      <div className={styles['Slider--default__item']}>
        <div className={styles['Slider--default__image']}>
          <div className={styles['Slider--default__icons']}>
            <button className={styles['Slider--default__button']}>
              <CartIcon onClick={handleAdd} className="" />
            </button>
            <button className={styles['Slider--default__button']}>
              <FavouriteIcon />
            </button>
            <PhotoView src={getSafeImageUrl(product.thumbnail)}>
              <button className={styles['Slider--default__button']}>
                <ZoomIcon />
              </button>
            </PhotoView>
          </div>
          <Link
            className={classNames(styles['Slider--default__link'], 'btn')}
            href={`/${locale}/product/${product.id}`}
          >
            {t('ViewDetails')}
          </Link>
          <Image
            src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
            alt={product.name}
            width={600}
            height={600}
            priority
          />
        </div>
        <div className={styles['Slider--default__content']}>
          <span className={styles['Slider--default__category']}>
            {product.category}
          </span>
          <span className={styles['Slider--default__code']}>
            Code - {product.code}
          </span>
          <span className={styles['Slider--default__price']}>
            <CurrencyPrice price={product.price} />
          </span>
        </div>
      </div>
    </PhotoProvider>
  );
};

export default SliderDefault;
