// src/app/[locale]/I18nProvider.tsx
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';

type Props = {
  children: ReactNode;
  locale: string;
};

export default async function I18nProvider({ children, locale }: Props) {
  const messages = (await import(`@/i18n/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
