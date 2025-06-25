import { getProducts } from '@/api/getProducts';
import ClientProductPage from './ClientProductPage';

interface StaticParams {
  locale: string;
  id: string;
}

export default function ProductsPage() {
  return <ClientProductPage />;
}

export async function generateStaticParams(): Promise<StaticParams[]> {
  const all = await getProducts();
  const locales = ['en', 'pl'];

  return locales.flatMap((locale) =>
    all.map((p) => ({
      locale,
      id: p.id,
    })),
  );
}
