// customSelectStyles.ts
import { StylesConfig } from 'react-select';

export const CustomSelectStyles: StylesConfig = {
  control: (base) => ({
    ...base,
    borderColor: 'var(--color-grey-2)',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'none',
    minWidth: '6rem',
    cursor: 'pointer',
    '&:hover': {
      borderColor: 'var(--color-grey-2)',
      backgroundColor: 'var(--color-grey-1)',
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: 'var(--color-black)',
    fontFamily: 'var(--font-lato), sans-serif',
    fontSize: '0.875rem',
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--color-grey-2)',
    marginTop: '0.25rem',
    boxShadow: 'none',
    padding: '.3rem .2rem',
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? 'var(--color-grey-1)' : 'transparent',
    fontFamily: 'var(--font-lato), sans-serif',
    color: 'var(--color-black)',
    fontSize: '0.875rem',
    cursor: 'pointer',
    borderRadius: 'var(--border-radius)',
  }),
};
