// app/layout.tsx
import type { Metadata } from 'next';
import 'react-photo-view/dist/react-photo-view.css';
import '@/styles/tabs.css';
import './_common.scss';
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

export const fontClasses = `${josefinSans.variable} ${lato.variable}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
