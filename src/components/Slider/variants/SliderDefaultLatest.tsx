import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { getSafeImageUrl } from '@/lib/utils';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { addToCart } from '@/store/slices/cartSlice';
import { Product } from '@/types/SliderTypes';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import CartIcon from '@/components/icons/CartIcon';
import FavouriteIcon from '@/components/icons/FavouriteIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';
import SaleIcon from '@/components/icons/SaleIcon';
import 'react-photo-view/dist/react-photo-view.css';
import styles from './styles/SliderDefaultLatest.module.scss';

const SliderDefaultLatest = ({ product }: { product: Product }) => {
  const t = useTranslations('categories');
  const { id, name, price, imageSet } = product;

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, imageSet }));
  };

  return (
    <PhotoProvider>
      <div className={styles['Slider--latest__item']}>
        <div className={styles['Slider--latest__image']}>
          <div className={styles['Slider--latest__icons']}>
            <button
              aria-label="Cart Icon"
              onClick={handleAdd}
              className={styles['Slider--latest__button']}
            >
              <CartIcon />
            </button>
            <button
              aria-label="Favourite Icon"
              className={styles['Slider--latest__button']}
            >
              <FavouriteIcon />
            </button>
            <PhotoView src={getSafeImageUrl(product.thumbnail)}>
              <button
                aria-label="Zoom Icon"
                className={styles['Slider--latest__button']}
              >
                <ZoomIcon />
              </button>
            </PhotoView>
          </div>
          <Image
            src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
            alt={product.name}
            width={600}
            height={600}
            priority
          />
          {product.isSale ? (
            <div className={styles['Slider--latest__isSale']}>
              <SaleIcon />
              <span>{t('isSale')}</span>
            </div>
          ) : null}
        </div>
        <div className={styles['Slider--latest__content']}>
          <span className={styles['Slider--latest__category']}>
            {t(product.category)}
          </span>
          <div className={styles['Slider--latest__prices']}>
            <span className={styles['Slider--latest__price']}>
              <CurrencyPrice price={product.price} />
            </span>
            <span className={styles['Slider--latest__price-old']}>
              <CurrencyPrice price={product.wasPrice} />
            </span>
          </div>
        </div>
      </div>
    </PhotoProvider>
  );
};

export default SliderDefaultLatest;
