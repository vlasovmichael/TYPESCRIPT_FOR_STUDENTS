// FilterGroup.tsx
import React from 'react';
import { useTranslations } from 'next-intl';
import { toggleFilter } from '@/store/slices/filtersSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import styles from './Filters.module.scss';
import classNames from 'classnames';

interface Props {
  title: string;
  options: string[];
  name: 'brand' | 'category' | 'discount' | 'rating';
  className?: string;
}

const FilterGroup: React.FC<Props> = ({ title, options, name, className }) => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => state.filters[name] as any[]);
  const t = useTranslations('filterCategories');

  return (
    <div className={styles.Group}>
      <div className={classNames(styles.Group__subtitle, 'subtitle')}>
        {t(title)}
      </div>
      {options.map((option) => {
        const isChecked = selected.includes(option);
        return (
          <label
            key={option}
            className={classNames(
              styles.Group__label,
              className ? styles[`Group__label--${className}`] : '',
            )}
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={isChecked}
              onChange={() => {
                dispatch(toggleFilter({ key: name, value: option }));
              }}
            />
            {t(option)}
          </label>
        );
      })}
    </div>
  );
};

export default FilterGroup;
