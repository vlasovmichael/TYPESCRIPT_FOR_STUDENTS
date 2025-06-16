// components/Pagination/Pagination.tsx
import React from 'react';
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

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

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
            [styles.active]: currentPage === page,
          })}
          onClick={() => handleClick(page)}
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
