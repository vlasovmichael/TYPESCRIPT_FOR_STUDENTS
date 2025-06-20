import React from 'react';
import { toggleFilter } from '@/store/slices/filtersSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import styles from './Filters.module.scss';
import classNames from 'classnames';

interface Props {
  title: string;
  options: string[];
  name: string;
  className?: string;
}

const FilterGroup: React.FC<Props> = ({ title, options, name, className }) => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => state.filters[name]);

  return (
    <div className={styles.Group}>
      <div className={classNames(styles.Group__subtitle, 'subtitle')}>
        {title}
      </div>
      {options.map((option, index) => {
        const isChecked = selected.includes(option);
        return (
          <label
            key={index}
            className={classNames(
              styles.Group__label,
              styles[`Group__label--${className}`],
            )}
          >
            <input
              type="checkbox"
              name={name}
              aria-label="Filter checkbox"
              value={option}
              checked={isChecked}
              onChange={() =>
                dispatch(toggleFilter({ key: name as any, value: option }))
              }
            />
            {option}
          </label>
        );
      })}
    </div>
  );
};

export default FilterGroup;
