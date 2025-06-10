'use client';

import { useTranslations } from 'next-intl';

import Tabs from '@/components/Tabs/Tabs';

import { discountData } from '@/lib/data';

import styles from './styles/Discount.module.scss';

export const Discount = () => {
  const t = useTranslations();

  return (
    <section className={styles.Discount}>
      <h2 className="text-center">{t('DiscountTitle')}</h2>
      <Tabs tabs={discountData} />
    </section>
  );
};

export default Discount;
