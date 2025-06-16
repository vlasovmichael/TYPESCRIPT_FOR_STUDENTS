import React from 'react';
import FilterGroup from './FilterGroup';
import FilterRange from './FilterRange';
import StarRating from '../StarRating/StarRating';
import styles from './Filters.module.scss';
import { useProductData } from '@/hooks/useProductData';
import { FiltersType } from '@/types/FiltersType';
import classNames from 'classnames';

export const Filters = () => {
  const {
    data: filters,
    loading,
    error,
  } = useProductData<FiltersType>((data) => data.filters);

  if (loading) return <div>Loading filters...</div>;
  if (error || !filters) return <div>Failed to load filters</div>;

  const BRAND_OPTIONS = filters.brand.values.slice(0, 6);
  const CATEGORY_OPTIONS = filters.category.values.slice(0, 7);
  const DISCOUNT_OPTIONS = filters.discountPercentage.values.slice(1, 4);

  return (
    <aside className={styles.Filters}>
      {/* Brand filter */}
      <FilterGroup
        title={filters.brand.label}
        options={BRAND_OPTIONS}
        name="brand"
        className={'brand'}
      />

      {/* Discount Offer filter */}
      <FilterGroup
        title={filters.discountPercentage.label}
        options={DISCOUNT_OPTIONS.map(String)}
        name="discount"
      />

      {/* Rating filter (single-select but using checkboxes here) */}
      <div className={styles.Group}>
        <div className="subtitle">{filters.rating.label}</div>
        {filters.rating.values
          .sort((a, b) => b - a)
          .map((rating) => (
            <label
              key={rating}
              className={classNames(
                styles.Group__label,
                styles[`Group__label--rating`],
              )}
            >
              <input type="checkbox" name="rating" value={rating} />
              <StarRating value={rating} />
            </label>
          ))}
      </div>

      {/* Category filter */}
      <FilterGroup
        title={filters.category.label}
        options={CATEGORY_OPTIONS}
        name="category"
      />

      {/* Price filter */}
      {/* <FilterGroup
        title={filters.price.label}
        options={[
          `Min: $${filters.price.values.min}`,
          `Max: $${filters.price.values.max}`,
        ]}
        name="price"
      /> */}
      <FilterRange
        label={filters.price.label}
        min={filters.price.values.min}
        max={filters.price.values.max}
        onChange={(val) => {
          console.log('Price filter changed:', val);
        }}
      />
    </aside>
  );
};

export default Filters;
