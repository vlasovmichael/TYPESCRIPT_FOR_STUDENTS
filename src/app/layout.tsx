// app/layout.tsx
import 'react-photo-view/dist/react-photo-view.css';
import './globals.css';

import { Josefin_Sans, Lato } from 'next/font/google';

const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-josefin',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-lato',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${josefinSans.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}
