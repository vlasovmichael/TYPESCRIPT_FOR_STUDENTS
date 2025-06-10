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

// import Image from 'next/image';
import { Product } from '@/types/SliderTypes';

import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';

type Props = {
  product: Product;
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

const AMOUNT_OF_SLIDES = 4;

export default function ProductPage({ params }: Props) {
  const t = useTranslations();

  const resolvedParams = use(params);
  const { products, loading, error } = useProducts();

  const product: Product | undefined = products.find(
    (p) => p.id === resolvedParams.id,
  );

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, quantity: 1 }));
  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }
  if (error) return <p>Something went wrong</p>;
  if (!product) return notFound();

  const { id, name, price } = product;

  const featuredProducts = filterProductsByCategory(products, [
    product.category,
  ]);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  console.log(product);

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <SliderWithPagination
          items={[product]}
          loading={loading}
          variant="vertical"
        />
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-pink-600 text-xl">
          <CurrencyPrice price={product.price} />
        </p>
        <p className="text-pink-600 text-xl">
          <CurrencyPrice price={product.wasPrice} />
        </p>
        <p className="mt-4">{product.description}</p>
        <StarRating value={product.rating.value} />
        <button onClick={handleAdd} className="btn">
          {t('addToCart')}
        </button>
      </div>
      <section>
        <Tabs tabs={ProductDescription} />
      </section>
      <section className='className="max-w-2xl mx-auto"'>
        <h2>{t('relatedProducts')}</h2>
        <SliderWithPagination
          items={productsToRender}
          loading={loading}
          variant="default"
          useSlider={false}
        />
      </section>
    </>
  );
}
