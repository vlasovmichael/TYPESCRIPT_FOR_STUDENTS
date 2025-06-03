'use client";';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { CurrencyPrice } from '@/components/CurrencyPrice';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale();

  return (
    <Link
      href={`/${locale}/product/${product.id}`}
      className="border rounded-xl p-4 hover:shadow-lg transition"
    >
      <img
        src={product.imageSet[0]}
        alt={product.name}
        className="w-full h-48 object-cover mb-4 rounded"
      />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-pink-600 font-bold">
        <CurrencyPrice price={product.price} />
      </p>
    </Link>
  );
}
