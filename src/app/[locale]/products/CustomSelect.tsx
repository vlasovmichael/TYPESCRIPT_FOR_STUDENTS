import Select from 'react-select';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setItemsPerPage,
  resetPagination,
} from '@/store/slices/paginationSlice';
import { useTranslations } from 'next-intl';
import CustomDropdownIndicator from './CustomSelectIndicator';
import { CustomSelectStyles } from './CustomSelectStyles';
import styles from './styles/CustomSelect.module.scss';

type SelectOption = {
  value: number;
  label: string;
};

const PerPageOptions = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 50, label: '50' },
];

const SortingOptions = () => {
  const i18 = useTranslations('Sorting');

  return [
    { value: 'price-dsc', label: i18('highToLow') },
    { value: 'price-asc', label: i18('lowToHigh') },
  ];
};

export const CustomSelect = () => {
  const t = useTranslations();
  const dispatch = useAppDispatch();
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);

  const handlePerPageChange = (selected: SelectOption | null) => {
    if (selected) {
      dispatch(setItemsPerPage(selected.value));
      dispatch(resetPagination());
    }
  };

  return (
    <>
      <div className={styles.CustomSelect}>
        <div className={styles.CustomSelect__item}>
          <span className={styles.CustomSelect__text}>
            {t('CustomSelectPage')}
          </span>
          <Select
            options={PerPageOptions}
            value={PerPageOptions.find((o) => o.value === itemsPerPage)}
            onChange={handlePerPageChange}
            components={{
              DropdownIndicator: CustomDropdownIndicator,
              IndicatorSeparator: () => null,
            }}
            isSearchable={false}
            styles={CustomSelectStyles}
          />
        </div>

        <div className={styles.CustomSelect__item}>
          <span className={styles.CustomSelect__text}>
            {t('CustomSelectSort')}
          </span>
          <Select
            options={SortingOptions()}
            defaultValue={SortingOptions()[0]}
            components={{
              DropdownIndicator: CustomDropdownIndicator,
              IndicatorSeparator: () => null,
            }}
            isSearchable={false}
            styles={CustomSelectStyles}
          />
        </div>
      </div>
    </>
  );
};

export default CustomSelect;
