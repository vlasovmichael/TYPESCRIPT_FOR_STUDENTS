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

type Props = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageSet: string[];
};

const SliderVertical = ({
  product,
  activeIndex = 0,
}: {
  product: Product;
  activeIndex?: number;
}) => {
  const { locale, t } = useLocaleAndTranslations();
  const { id, name, price } = product;

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1, imageSet }));
  };

  // console.log(product);

  return (
    <PhotoProvider>
      <PhotoView src={getSafeImageUrl(product.imageSet[activeIndex])}>
        <Image
          src={getSafeImageUrl(product.imageSet[activeIndex])}
          alt={product.name}
          width={600}
          height={600}
          priority
        />
      </PhotoView>
    </PhotoProvider>
  );
};

export default SliderVertical;
