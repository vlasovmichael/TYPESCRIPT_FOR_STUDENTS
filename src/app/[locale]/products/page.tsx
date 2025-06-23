'use client';

import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';

import { useTranslations } from 'next-intl';

export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const t = useTranslations();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong</p>;

  return (
    <section className="p-8">
      <h2 className="text-center text-3xl mb-8">{t('featuredProducts')}</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
