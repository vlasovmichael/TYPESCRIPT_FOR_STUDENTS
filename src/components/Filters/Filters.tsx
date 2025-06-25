import React from 'react';
import { useTranslations } from 'next-intl';
import getPriceRanges, { PriceOption } from './getPriceRanges';
import StarRating from '../StarRating/StarRating';
import Spinner from '@/components/Spinner/Spinner';
import { useProductData } from '@/hooks/useProductData';
import { FiltersType } from '@/types/FiltersType';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setPrice,
  resetFilters,
  toggleFilter,
} from '@/store/slices/filtersSlice';
import FilterGroup from './FilterGroup';
import { FILTER_NAMES } from './FiltersNames';
import { FILTER_LIMITS } from './FilterLimits';
import classNames from 'classnames';
import styles from './Filters.module.scss';

export const Filters: React.FC = () => {
  const {
    data: filters,
    loading,
    error,
  } = useProductData<FiltersType>((data) => data.filters);

  const t = useTranslations('filterCategories');
  const dispatch = useAppDispatch();
  const selectedFilters = useAppSelector((state) => state.filters);

  if (loading) return <Spinner />;
  if (error || !filters) return <div>Failed to load filters</div>;

  const BRAND_OPTIONS = filters.brand.values.slice(
    0,
    FILTER_LIMITS.MAX_BRANDS_TO_DISPLAY,
  );
  const CATEGORY_OPTIONS = filters.category.values.slice(
    0,
    FILTER_LIMITS.MAX_CATEGORIES_TO_DISPLAY,
  );
  const DISCOUNT_OPTIONS = filters.discountPercentage.values.slice(
    FILTER_LIMITS.DISCOUNT_SLICE_START,
    FILTER_LIMITS.DISCOUNT_SLICE_END,
  );

  const rawPriceValues = filters.price.values;
  const minRaw = rawPriceValues.min;
  const maxRaw = rawPriceValues.max;

  const hasPriceData = minRaw != null && maxRaw != null;

  const PRICE_OPTIONS: PriceOption[] = hasPriceData
    ? getPriceRanges(
        minRaw as number,
        maxRaw as number,
        FILTER_LIMITS.PRICE_DIVIDED_PARTS,
      )
    : [];

  return (
    <aside className={styles.Filters}>
      {/* Brand filter */}
      <FilterGroup
        title={filters.brand.label}
        options={BRAND_OPTIONS}
        name={FILTER_NAMES.BRAND}
        className={FILTER_NAMES.BRAND}
      />

      {/* Discount Offer filter */}
      <FilterGroup
        title={filters.discountPercentage.label}
        options={DISCOUNT_OPTIONS.map(String)}
        name={FILTER_NAMES.DISCOUNT}
      />

      {/* Rating filter */}
      <div className={styles.Group}>
        <div className={classNames(styles.Group__subtitle, 'subtitle')}>
          {t(filters.rating.label)}
        </div>
        {filters.rating.values
          .slice()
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
                  type={FILTER_NAMES.CHECKBOX}
                  name={FILTER_NAMES.RATING}
                  value={rating}
                  checked={isChecked}
                  onChange={() =>
                    dispatch(
                      toggleFilter({ key: FILTER_NAMES.RATING, value: rating }),
                    )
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
        name={FILTER_NAMES.CATEGORY}
      />

      {/* Price filter */}
      {hasPriceData ? (
        <div className={styles.Group}>
          <div className={classNames(styles.Group__subtitle, 'subtitle')}>
            {t(filters.price.label)}
          </div>
          {PRICE_OPTIONS.map((option) => {
            const [optMin, optMax] = option.value;
            const isChecked = selectedFilters.price.some(
              (range) =>
                Array.isArray(range) &&
                range[0] === optMin &&
                range[1] === optMax,
            );
            const labelText =
              optMax === Infinity ? `${optMin}+` : `${optMin} - ${optMax}`;

            return (
              <label
                key={`${optMin}-${optMax === Infinity ? 'plus' : optMax}`}
                className={styles.Group__label}
              >
                <input
                  type={FILTER_NAMES.CHECKBOX}
                  checked={isChecked}
                  onChange={() => dispatch(setPrice([optMin, optMax]))}
                />
                {labelText}
              </label>
            );
          })}
        </div>
      ) : (
        <div className={styles.Group}>
          <div className={classNames(styles.Group__subtitle, 'subtitle')}>
            {filters.price.label} unavailable
          </div>
        </div>
      )}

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
