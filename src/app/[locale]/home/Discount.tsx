'use client';

import { useTranslations } from 'next-intl';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import Tabs from '@/components/Tabs/Tabs';
import { discountData } from '@/lib/data';
import styles from './styles/Discount.module.scss';

export const Discount = () => {
  const t = useTranslations('discountSection');
  const { locale } = useLocaleAndTranslations();

  const getDiscountData = discountData(t, locale);

  return (
    <section className={styles.Discount}>
      <div className="custom-container">
        <h2 className="text-center">{t('DiscountTitle')}</h2>
        <Tabs tabs={getDiscountData} />
      </div>
    </section>
  );
};

export default Discount;
