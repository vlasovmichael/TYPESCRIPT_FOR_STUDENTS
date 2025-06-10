// app/[locale]/layout.tsx
import { ReactNode } from 'react';
import Providers from '@/store/Providers';
import I18nProvider from './I18nProvider';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
interface LocaleLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout(props: LocaleLayoutProps) {
  const { children } = props;
  const { locale } = await props.params;

  return (
    <I18nProvider locale={locale}>
      <Providers>
        <Header />
        {children}
        <Footer />
      </Providers>
    </I18nProvider>
  );
}
