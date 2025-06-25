// app/[locale]/layout.tsx
import { ReactNode } from 'react';
import Providers from '@/store/Providers';
import I18nProvider from './I18nProvider';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './layout.module.scss';

// Reuse font classes from root layout
import { fontClasses } from '../layout';

interface LocaleLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  return (
    <html lang={locale} className={fontClasses}>
      <body>
        <I18nProvider locale={locale}>
          <Providers>
            <div className={styles.out}>
              <Header />
              {children}
              <Footer />
            </div>
          </Providers>
        </I18nProvider>
      </body>
    </html>
  );
}
