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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
