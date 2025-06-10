'use client';

import { useTranslations } from 'next-intl';

import { Product } from '@/types/SliderTypes';

import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';

import Image from 'next/image';
import UniqueShape from '@/components/icons/UniqueShape';

export const Unique = () => {
  const t = useTranslations();
  // const { id, name, price } = product;

  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1 }));
  };

  return (
    <section className="p-8">
      <h3 className="text-center mb-8">{t('uniqueHeader')}</h3>
      <ul>
        <li>{t('uniqueListOne')}</li>
        <li>{t('uniqueListTwo')}</li>
        <li>{t('uniqueListThree')}</li>
      </ul>
      <button onClick={handleAdd} className="btn">
        {t('addToCart')}
      </button>
      <Image
        src="/assets/unique-image.png"
        className="w-full rounded-lg mb-6"
        alt="unique-image"
        width={387}
        height={286}
      />
      <UniqueShape className="" />
    </section>
  );
};

export default Unique;
