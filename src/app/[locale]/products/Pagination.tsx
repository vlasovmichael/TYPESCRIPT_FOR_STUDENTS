import React from 'react';
import { PAGINATION_LIMITS } from './PaginationLimits';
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

  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= PAGINATION_LIMITS.MAX_VISIBLE_PAGES) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const showLeftDots = currentPage > PAGINATION_LIMITS.SHOW_LEFT_DOTS_AFTER;
      const showRightDots =
        currentPage < totalPages - PAGINATION_LIMITS.SHOW_RIGHT_DOTS_BEFORE;

      pages.push(1);

      if (showLeftDots && currentPage > PAGINATION_LIMITS.LEFT_DOTS_IF_AFTER) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - PAGINATION_LIMITS.RANGE_OFFSET);
      const end = Math.min(
        totalPages - 1,
        currentPage + PAGINATION_LIMITS.RANGE_OFFSET,
      );

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (
        showRightDots &&
        currentPage < totalPages - PAGINATION_LIMITS.RIGHT_DOTS_IF_BEFORE
      ) {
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
