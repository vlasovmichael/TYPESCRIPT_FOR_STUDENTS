import Select from 'react-select';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setItemsPerPage,
  resetPagination,
} from '@/store/slices/paginationSlice';
import { setSortOrder } from '@/store/slices/sortSlice';
import { useTranslations } from 'next-intl';
import CustomDropdownIndicator from './CustomSelectIndicator';
import { CustomSelectStyles } from './CustomSelectStyles';
import { StylesConfig } from 'react-select';
import styles from './styles/CustomSelect.module.scss';

type SelectOption = {
  value: number;
  label: string;
};

type SortingOption = {
  value: 'default' | 'price-asc' | 'price-dsc';
  label: string;
};

const PerPageOptions: SelectOption[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 50, label: '50' },
];

const getSortingOptions = (
  i18: ReturnType<typeof useTranslations>,
): SortingOption[] => [
  { value: 'default', label: i18('defaultSorting') },
  { value: 'price-dsc', label: i18('highToLow') },
  { value: 'price-asc', label: i18('lowToHigh') },
];

export const CustomSelect = () => {
  const t = useTranslations();
  const tSorting = useTranslations('Sorting');

  const dispatch = useAppDispatch();
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);
  const sortOrder = useAppSelector((state) => state.sorting.sortOrder);

  const sortingOptions = getSortingOptions(tSorting);

  const handlePerPageChange = (selected: SelectOption | null) => {
    if (selected) {
      dispatch(setItemsPerPage(selected.value));
      dispatch(resetPagination());
    }
  };

  const handleSortChange = (selected: SortingOption | null) => {
    if (selected) {
      dispatch(setSortOrder(selected.value));
      dispatch(resetPagination());
    }
  };

  return (
    <div className={styles.CustomSelect}>
      <div className={styles.CustomSelect__item}>
        <span className={styles.CustomSelect__text}>
          {t('CustomSelectPage')}
        </span>
        <Select<SelectOption>
          options={PerPageOptions}
          value={PerPageOptions.find((o) => o.value === itemsPerPage)}
          onChange={handlePerPageChange}
          components={{
            DropdownIndicator: CustomDropdownIndicator,
            IndicatorSeparator: () => null,
          }}
          isSearchable={false}
          styles={CustomSelectStyles as StylesConfig<SelectOption, false>}
        />
      </div>

      <div className={styles.CustomSelect__item}>
        <span className={styles.CustomSelect__text}>
          {t('CustomSelectSort')}
        </span>
        <Select<SortingOption>
          options={sortingOptions}
          value={sortingOptions.find((o) => o.value === sortOrder)}
          onChange={handleSortChange}
          components={{
            DropdownIndicator: CustomDropdownIndicator,
            IndicatorSeparator: () => null,
          }}
          isSearchable={false}
          styles={CustomSelectStyles as StylesConfig<SortingOption, false>}
        />
      </div>
    </div>
  );
};

export default CustomSelect;
