// app/[locale]/layout.tsx
import "../globals.css";

import { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import Providers from "@/lib/Providers";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface LocaleLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = (await import(`../../messages/${params.locale}.json`))
    .default;

  return (
    <html lang={params.locale}>
      <body>
        <NextIntlClientProvider locale={params.locale} messages={messages}>
          <Providers>
            <Header />
            {children}
            <Footer />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
