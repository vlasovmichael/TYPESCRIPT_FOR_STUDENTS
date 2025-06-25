'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { SliderWithPagination } from '@/components/Slider/Slider';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import { CATEGORIES_ENUM } from '@/types/CategoriesTypes';
import HeroShapeIcon from '@/components/icons/HeroShapeIcon';
import classNames from 'classnames';
import styles from './styles/Hero.module.scss';

const AMOUNT_OF_SLIDES = 3;

export default function Hero() {
  const { locale, t } = useLocaleAndTranslations();
  const { products, loading } = useProducts();
  const audioProducts = filterProductsByCategory(products, [
    CATEGORIES_ENUM.AUDIO_EQUIPMENT,
  ]);
  const productsToRender = audioProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <section className={styles.Hero}>
      <div
        className={classNames(
          styles.Hero__container,
          'custom-container relative flex items-center flex-col',
        )}
      >
        <Image
          src="/assets/hero-lamp.png"
          className={styles.Hero__lamp}
          alt="Hero lamp"
          width={387}
          height={387}
        />
        <div className={styles.Hero__content}>
          <span className={styles.Hero__SubTitle}>{t('HeroSubTitle')}....</span>
          <h1>{t('HeroTitle')}</h1>
          <p className={styles.Hero__Description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in
            est adipiscing in phasellus non in justo.
          </p>
          <Link className="btn" href={`/${locale}/products`}>
            {t('HeroButton')}
          </Link>
        </div>
        <div className={styles.Hero__Slider}>
          <SliderWithPagination
            items={productsToRender}
            loading={loading}
            variant={SLIDER_VARIANT_ENUM.IMAGE_ONLY}
          />
          <div className={styles.Hero__discount}>
            <h3>{t('HeroDiscount')}</h3>
            <HeroShapeIcon />
          </div>
        </div>
      </div>
    </section>
  );
}
