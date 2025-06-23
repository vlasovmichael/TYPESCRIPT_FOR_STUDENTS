import { getProducts } from '@/api/getProducts';

import ClientProductPage from './ClientProductPage';

export default function ProductsPage({ params }: { params: any }) {
  return <ClientProductPage params={params} />;
}

export async function generateStaticParams() {
  const products = await getProducts();

  const locales = ['en', 'pl'];

  return locales.flatMap((locale) =>
    products.map((product) => ({
      locale,
      id: product.id,
    })),
  );
}
