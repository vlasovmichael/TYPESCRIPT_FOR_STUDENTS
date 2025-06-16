'use client';

import { useProducts } from '@/hooks/useProducts';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { useTranslations } from 'next-intl';
import { Filters } from '@/components/Filters/Filters';
import LayoutSwitcher from './LayoutSwitcher';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setLayout } from '@/store/slices/layoutSlice';
import { setCurrentPage } from '@/store/slices/paginationSlice';
import { CustomSelect } from './CustomSelect';
import Pagination from './Pagination';
import styles from './styles/Products.module.scss';
import classNames from 'classnames';

export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const searchParams = useSearchParams();
  const t = useTranslations();
  const query = searchParams.get('search')?.toLowerCase() || '';
  const layout = useAppSelector((state) => state.layout.layout);
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);

  const filteredProducts = query
    ? products.filter((product) => product.name.toLowerCase().includes(query))
    : products;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong</p>;

  return (
    <section>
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
            <div className="text-center text-lg text-gray-500">
              {t('noProductsFound')}
              <strong> {query}</strong>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
