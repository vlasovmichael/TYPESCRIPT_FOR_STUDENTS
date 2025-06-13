'use client';

import { useTranslations } from 'next-intl';
import Tabs from '@/components/Tabs/Tabs';
import { discountData } from '@/lib/data';
import styles from './styles/Discount.module.scss';

export const Discount = () => {
  const t = useTranslations('discountSection');
  const getDiscountData = discountData(t);

  return (
    <section className={styles.Discount}>
      <div className="container mx-auto">
        <h2 className="text-center">{t('DiscountTitle')}</h2>
        <Tabs tabs={getDiscountData} />
      </div>
    </section>
  );
};

export default Discount;
