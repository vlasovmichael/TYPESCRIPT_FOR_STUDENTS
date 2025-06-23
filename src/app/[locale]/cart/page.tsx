'use client';

import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import Image from 'next/image';
import Link from 'next/link';

import '@/styles/Cart/index.scss';
import '@/styles/Button/index.scss';

export default function CartPage() {
  const params = useParams();
  const locale = typeof params?.locale === 'string' ? params.locale : 'en';
  const t = useTranslations();

  return (
    <div className="Cart">
      <div className="LayoutBox">
        <Image
          src="/assets/empty-cart.jpg"
          className="Cart__empty-image"
          alt="Site logo"
          width={387}
          height={286}
        />
        <h3>{t('emptyCart')}</h3>
        <Link className="btn" href={`/${locale}/products`}>
          {t('emptyCartButton')}
        </Link>
      </div>
    </div>
  );
}
