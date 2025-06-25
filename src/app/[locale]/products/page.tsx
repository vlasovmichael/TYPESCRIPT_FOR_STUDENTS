import ClientProductsPage from './ClientProductsPage';

export default function ProductsPage() {
  return <ClientProductsPage />;
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pl' }];
}
