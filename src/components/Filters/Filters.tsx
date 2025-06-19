import React from 'react';
import FilterGroup from './FilterGroup';
import GetPriceRanges from './getPriceRanges';
import StarRating from '../StarRating/StarRating';
import Spinner from '@/components/Spinner/Spinner';
import { useProductData } from '@/hooks/useProductData';
import { FiltersType } from '@/types/FiltersType';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setPrice, resetFilters } from '@/store/slices/filtersSlice';
import { toggleFilter } from '@/store/slices/filtersSlice';
import { useTranslations } from 'next-intl';
import classNames from 'classnames';
import styles from './Filters.module.scss';

export const Filters = () => {
  const {
    data: filters,
    loading,
    error,
  } = useProductData<FiltersType>((data) => data.filters);

  const t = useTranslations();
  const dispatch = useAppDispatch();
  const selectedFilters = useAppSelector((state) => state.filters);

  if (loading) return <Spinner />;
  if (error || !filters) return <div>Failed to load filters</div>;

  const BRAND_OPTIONS = filters.brand.values.slice(0, 6);
  const CATEGORY_OPTIONS = filters.category.values.slice(0, 7);
  const DISCOUNT_OPTIONS = filters.discountPercentage.values.slice(1, 4);
  const { min, max } = filters.price.values;
  const PRICE_DIVIDED_PARTS = 4;
  const PRICE_OPTIONS = GetPriceRanges(min, max, PRICE_DIVIDED_PARTS);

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
        <div className={classNames(styles.Group__subtitle, 'subtitle')}>
          {filters.rating.label}
        </div>
        {filters.rating.values
          .sort((a, b) => b - a)
          .map((rating) => {
            const isChecked = selectedFilters.rating.includes(rating);
            return (
              <label
                key={rating}
                className={classNames(
                  styles.Group__label,
                  styles[`Group__label--rating`],
                )}
              >
                <input
                  type="checkbox"
                  name="rating"
                  value={rating}
                  checked={isChecked}
                  onChange={() =>
                    dispatch(toggleFilter({ key: 'rating', value: rating }))
                  }
                />
                <StarRating value={rating} />
              </label>
            );
          })}
      </div>

      {/* Category filter */}
      <FilterGroup
        title={filters.category.label}
        options={CATEGORY_OPTIONS}
        name="category"
      />

      {/* Price filter */}
      <div className={styles.Group}>
        <div className={classNames(styles.Group__subtitle, 'subtitle')}>
          {filters.price.label}
        </div>
        {PRICE_OPTIONS.map((option) => {
          const [min, max] = option.value;
          const isChecked = selectedFilters.price.some(
            (range) =>
              Array.isArray(range) && range[0] === min && range[1] === max,
          );

          return (
            <label
              key={`${min}-${max ?? 'plus'}`}
              className={styles.Group__label}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => dispatch(setPrice([min, max]))}
              />
              {max == null ? `${min}+` : `${min} - ${max}`}
            </label>
          );
        })}
      </div>
      <button
        onClick={() => dispatch(resetFilters())}
        className={classNames(styles.Group__reset, 'btn')}
      >
        {t('ResetFilters')}
      </button>
    </aside>
  );
};

export default Filters;
