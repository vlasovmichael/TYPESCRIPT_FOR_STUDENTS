// components/Pagination/Pagination.tsx
import React from 'react';
import { useSyncFiltersWithURL } from '@/hooks/useSyncFiltersWithURL';
import styles from './styles/Pagination.module.scss';
import classNames from 'classnames';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handleClick = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  useSyncFiltersWithURL();

  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const showLeftDots = currentPage > 3;
      const showRightDots = currentPage < totalPages - 2;

      pages.push(1);

      if (showLeftDots && currentPage > 4) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (showRightDots && currentPage < totalPages - 3) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <ul className={styles.Pagination}>
      <li
        className={classNames(styles.Pagination__button, {
          [styles.disabled]: currentPage === 1,
        })}
        onClick={() => handleClick(currentPage - 1)}
      >
        &laquo;
      </li>

      {pages.map((page) => (
        <li
          key={page}
          className={classNames(styles.Pagination__page, {
            [styles.active]: page === currentPage,
            [styles.ellipsis]: page === '...',
          })}
          onClick={() => {
            if (typeof page === 'number') handleClick(page);
          }}
        >
          {page}
        </li>
      ))}

      <li
        className={classNames(styles.Pagination__button, {
          [styles.disabled]: currentPage === totalPages,
        })}
        onClick={() => handleClick(currentPage + 1)}
      >
        &raquo;
      </li>
    </ul>
  );
};

export default Pagination;
