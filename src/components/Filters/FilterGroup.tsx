import React from 'react';
import styles from './Filters.module.scss';
import classNames from 'classnames';

interface Props {
  title: string;
  options: string[];
  name: string;
  className?: string;
}

const FilterGroup: React.FC<Props> = ({ title, options, name, className }) => {
  return (
    <div className={styles.Group}>
      <div className="subtitle">{title}</div>
      {options.map((option, index) => (
        <label
          key={index}
          className={classNames(
            styles.Group__label,
            styles[`Group__label--${className}`],
          )}
        >
          <input type="checkbox" name={name} value={option} />
          {option}
        </label>
      ))}
    </div>
  );
};

export default FilterGroup;
