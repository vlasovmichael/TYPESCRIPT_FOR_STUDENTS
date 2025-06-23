import Link from 'next/link';
import Image from 'next/image';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import styles from './Cart.module.scss';

export const CartEmpty = () => {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <div className={styles.Cart__empty}>
      <Image
        src="/assets/empty-cart.jpg"
        className={styles.Cart__empty_image}
        alt="Site logo"
        width={387}
        height={286}
      />
      <h3>{t('emptyCart')}</h3>
      <Link className="btn" href={`/${locale}/products`}>
        {t('emptyCartButton')}
      </Link>
    </div>
  );
};

export default CartEmpty;
