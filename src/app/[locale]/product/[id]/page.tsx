'use client';

import { useProducts } from '@/hooks/useProducts';
import { notFound } from 'next/navigation';
import { CurrencyPrice } from '@/components/CurrencyPrice';

type Props = { params: { id: string } };

export default function ProductPage({ params }: Props) {
  const { products, loading, error } = useProducts();
  const product = products.find((p) => p.id === params.id);

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }
  if (error) return <p>Something went wrong</p>;
  if (!product) return notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <img
        src={product.image}
        alt={product.name}
        className="w-full rounded-lg mb-6"
      />
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-pink-600 text-xl">
        <CurrencyPrice price={product.price} />
      </p>
      <p className="mt-4">{product.description}</p>
    </div>
  );
}
