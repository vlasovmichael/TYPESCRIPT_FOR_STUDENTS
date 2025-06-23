// FilterGroup.tsx
import React from 'react';
import { toggleFilter } from '@/store/slices/filtersSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import styles from './Filters.module.scss';
import classNames from 'classnames';

interface Props {
  title: string;
  options: string[];
  name: 'brand' | 'category' | 'discount' | 'rating'; // ensure correct union
  className?: string;
}

const FilterGroup: React.FC<Props> = ({ title, options, name, className }) => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => state.filters[name] as any[]);
  console.log(`FilterGroup ${name} selected:`, selected);

  return (
    <div className={styles.Group}>
      <div className={classNames(styles.Group__subtitle, 'subtitle')}>
        {title}
      </div>
      {options.map((option) => {
        // Normalize option if needed (see below); for now use raw
        const isChecked = selected.includes(option);
        return (
          <label
            key={option} // use option as key, not index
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
                console.log(`Toggling ${name}:`, option);
                dispatch(toggleFilter({ key: name, value: option }));
              }}
            />
            {option}
          </label>
        );
      })}
    </div>
  );
};

export default FilterGroup;
