import Link from 'next/link';
import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import classNames from 'classnames';
import styles from './styles/SliderCategoryOnly.module.scss';

const SliderCategoryOnly = ({ product }: { product: Product }) => {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <div className={styles['Slider--CategoryOnly__item']}>
      <div className={styles['Slider--CategoryOnly__image']}>
        <Image
          src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
          alt={product.name}
          width={600}
          height={600}
          priority
        />
        <Link
          className={classNames(styles['Slider--CategoryOnly__link'], 'btn')}
          href={`/${locale}/products?category=${encodeURIComponent(product.category.toLowerCase())}`}
        >
          {t('ViewCategory')}
        </Link>
      </div>
      <span className={styles['Slider--CategoryOnly__category']}>
        {product.category}
      </span>
    </div>
  );
};

export default SliderCategoryOnly;
