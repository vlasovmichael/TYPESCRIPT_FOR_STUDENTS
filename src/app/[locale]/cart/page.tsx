// src/app/[locale]/products/page.tsx
import ClientCartPage from './ClientCartPage';

export default function ProductsPage() {
  return <ClientCartPage />;
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pl' }];
}
