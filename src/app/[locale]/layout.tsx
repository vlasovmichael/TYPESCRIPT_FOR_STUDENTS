// app/[locale]/layout.tsx
import '../globals.css';

import { ReactNode } from 'react';
import Providers from '@/store/Providers';
import I18nProvider from './I18nProvider';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
interface LocaleLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  return (
    <I18nProvider locale={params.locale}>
      <Providers>
        <Header />
        {children}
        <Footer />
      </Providers>
    </I18nProvider>
  );
}
