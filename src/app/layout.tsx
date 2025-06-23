// app/layout.tsx
import { Metadata } from 'next';
import 'react-photo-view/dist/react-photo-view.css';
import '@/styles/tabs.css';
import '@/styles/Button/_Button.scss';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Hekto',
    template: '%s | Hekto',
  },
  description: 'Welcome to Hekto — the best place to shop.',
};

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
    <html lang="en" className={`${josefinSans.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}
