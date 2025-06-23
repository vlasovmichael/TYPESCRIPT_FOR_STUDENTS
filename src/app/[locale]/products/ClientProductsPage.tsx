// src/app/[locale]/products/ClientProductsPage.tsx
'use client';

import { useEffect } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { useTranslations } from 'next-intl';
import { Filters } from '@/components/Filters/Filters';
import LayoutSwitcher from './LayoutSwitcher';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setLayout } from '@/store/slices/layoutSlice';
import { setCurrentPage } from '@/store/slices/paginationSlice';
import { useSyncWithURL } from '@/hooks/useSyncWithURL';
import { CustomSelect } from './CustomSelect';
import Pagination from './Pagination';
import Spinner from '@/components/Spinner/Spinner';
import { filterProducts } from '@/store/selectors';
import NoProductsIcon from '@/components/icons/NoProductsIcon';
import styles from './styles/Products.module.scss';
import classNames from 'classnames';

export default function ClientProductsPage() {
  const { products, loading, error } = useProducts();
  const searchParams = useSearchParams();
  const t = useTranslations();
  const query = searchParams.get('search')?.toLowerCase() || '';
  const layout = useAppSelector((state) => state.layout.layout);
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);
  const filters = useAppSelector((state) => state.filters);
  const sortOrder = useAppSelector((state) => state.sorting.sortOrder);

  const filteredProducts = filterProducts(products, filters, query, sortOrder);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const safePage = Math.min(currentPage, totalPages || 1);
  const startIndex = (safePage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  useSyncWithURL();

  //   useEffect(() => {
  //     dispatch(setCurrentPage(1));
  //   }, [query, dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-150">
        <Spinner />
      </div>
    );
  }
  if (error) return <p>Something went wrong</p>;

  return (
    <section className={styles.ProductsMain}>
      <div className="container mx-auto">
        <h2 className="text-center text-3xl mb-8">{t('Products')}</h2>
        <div className={styles.Products__settings}>
          <CustomSelect />
          <LayoutSwitcher
            layout={layout}
            setLayout={(l) => dispatch(setLayout(l))}
          />
        </div>
        <div className={styles.Products}>
          <Filters />
          {filteredProducts.length > 0 ? (
            <div className={styles.Products__main}>
              <ul
                className={classNames(
                  styles.Products__grid,
                  layout === 'list' && styles.list,
                )}
              >
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => dispatch(setCurrentPage(page))}
                />
              )}
            </div>
          ) : (
            <div className={styles.Products__main}>
              <div className={styles.Products__not_found}>
                <NoProductsIcon />
                {t('noProductsFound')}
                <strong> {query}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
