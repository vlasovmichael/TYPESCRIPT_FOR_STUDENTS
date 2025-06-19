// store/filtersSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type PriceRange = [number, number];

export type FiltersState = {
  brand: string[];
  category: string[];
  discount: string[];
  rating: number[];
  price: PriceRange[];
};

type URLFiltersPayload = Partial<FiltersState> & {
  price: { min: number; max: number };
};

const initialState: FiltersState = {
  brand: [],
  category: [],
  discount: [],
  rating: [],
  price: [],
};

type ToggleableKeys = Exclude<keyof FiltersState, 'price'>;

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    toggleFilter: (
      state,
      action: PayloadAction<{
        key: ToggleableKeys;
        value: string | number;
      }>,
    ) => {
      const { key, value } = action.payload;

      if (key === 'brand' || key === 'category' || key === 'discount') {
        const array = state[key] as string[];
        state[key] = array.includes(value as string)
          ? array.filter((v) => v !== value)
          : [...array, value as string];
      } else if (key === 'rating') {
        const array = state[key] as number[];
        state[key] = array.includes(value as number)
          ? array.filter((v) => v !== value)
          : [...array, value as number];
      }
    },
    setPrice: (state, action: PayloadAction<[number, number]>) => {
      const [min, max] = action.payload;

      const index = state.price.findIndex(
        ([rangeMin, rangeMax]) => rangeMin === min && rangeMax === max,
      );

      if (index !== -1) {
        state.price.splice(index, 1);
      } else {
        state.price.push([min, max]);
      }
    },
    setFiltersFromURL: (state, action: PayloadAction<URLFiltersPayload>) => {
      const data = action.payload;
      return {
        ...state,
        ...data,
        price: [[data.price.min, data.price.max]],
      };
    },
    resetFilters: () => initialState,
    setFilterValues(state, action) {
      const { key, values } = action.payload;
      state[key] = values;
    },
  },
});

export const {
  toggleFilter,
  setPrice,
  resetFilters,
  setFiltersFromURL,
  setFilterValues,
} = filtersSlice.actions;
export default filtersSlice.reducer;
