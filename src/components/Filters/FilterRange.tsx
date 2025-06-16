import React, { useState } from 'react';
import styles from './Filters.module.scss';

interface RangeFilterProps {
  label: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
  value?: number;
}

const RangeFilter: React.FC<RangeFilterProps> = ({
  label,
  min,
  max,
  onChange,
  value = min,
}) => {
  const [currentValue, setCurrentValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentValue(val);
    onChange(val);
  };

  return (
    <div className={styles.Group}>
      <div className="subtitle">{label}</div>
      <input
        type="range"
        min={min}
        max={max}
        value={currentValue}
        onChange={handleChange}
        className={styles.rangeInput}
      />
      <div>Selected Price: ${currentValue}</div>
    </div>
  );
};

export default RangeFilter;
