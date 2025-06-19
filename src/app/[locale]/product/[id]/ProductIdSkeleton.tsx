'use client';

import { SkeletonComponent } from '@/components/ui/Skeleton';
import styles from './ProductItem.module.scss';
import classNames from 'classnames';

export const ProductIdSkeleton = () => {
  return (
    <div className={styles.ProductItem}>
      <div className="container mx-auto">
        <div className={styles.ProductItem__sliders}>
          <SkeletonComponent className="bg-gray-300 w-full rounded wipe" />
          <SkeletonComponent className="bg-gray-300 w-full rounded wipe" />
          <SkeletonComponent className="bg-gray-300 w-full rounded wipe" />
          <div className={styles.ProductItem__main}>
            <h3 className={styles.ProductItem__title}>
              <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
            </h3>
            <div className={styles.ProductItem__rating}>
              <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
            </div>
            <div className={styles.ProductItem__prices}>
              <span className={styles.ProductItem__price}>
                <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
              </span>
              <span className={styles.ProductItem__price_old}>
                <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
              </span>
            </div>
            <p className={styles.ProductItem__description}>
              <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
            </p>
            <button className={classNames(styles.ProductItem__button, 'btn')}>
              <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
            </button>
          </div>
        </div>
        <section className={styles.TabsSection}>
          <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
        </section>
        <section>
          <h3>
            <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
          </h3>
          <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
        </section>
      </div>
    </div>
  );
};

export default ProductIdSkeleton;
