'use client";';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { CurrencyPrice } from '@/components/CurrencyPrice';

import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';

import { Product } from '@/types/SliderTypes';

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale();

  return (
    <Link
      href={`/${locale}/product/${product.id}`}
      className="border rounded-xl p-4 hover:shadow-lg transition"
    >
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
  );
}
