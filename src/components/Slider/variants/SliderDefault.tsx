import Link from 'next/link';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { getSafeImageUrl } from '@/lib/utils';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import { Product } from '@/types/SliderTypes';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import CartIcon from '@/components/icons/CartIcon';
import FavouriteIcon from '@/components/icons/FavouriteIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';
import { addToCart } from '@/store/slices/cartSlice';
import classNames from 'classnames';
import styles from './styles/SliderDefault.module.scss';

const SliderDefault = ({ product }: { product: Product }) => {
  const { locale, t } = useLocaleAndTranslations('categories');
  const { id, name, price, imageSet } = product;

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, imageSet }));
  };

  return (
    <PhotoProvider>
      <div className={styles['Slider--default__item']}>
        <div className={styles['Slider--default__image']}>
          <div className={styles['Slider--default__icons']}>
            <button
              onClick={handleAdd}
              aria-label="Cart Icon"
              className={styles['Slider--default__button']}
            >
              <CartIcon className="" />
            </button>
            <button
              aria-label="Favourite Icon"
              className={styles['Slider--default__button']}
            >
              <FavouriteIcon />
            </button>
            <PhotoView src={getSafeImageUrl(product.thumbnail)}>
              <button
                aria-label="Zoom Icon"
                className={styles['Slider--default__button']}
              >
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
            src={getSafeImageUrl(product.imageSet[0])}
            alt={product.name}
            width={600}
            height={600}
            priority
          />
        </div>
        <div className={styles['Slider--default__content']}>
          <span className={styles['Slider--default__category']}>
            {t(product.category)}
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
