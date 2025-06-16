'use client";';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';
import styles from '@/app/[locale]/products/styles/Products.module.scss';

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale();

  return (
    <li className={styles.Products__item}>
      <Link href={`/${locale}/product/${product.id}`} className="">
        <Image
          src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
          className="w-full rounded-lg mb-6"
          alt={product.name}
          width={387}
          height={286}
        />
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-pink-600 font-bold">
          <CurrencyPrice price={product.price} />
        </p>
      </Link>
    </li>
  );
}
