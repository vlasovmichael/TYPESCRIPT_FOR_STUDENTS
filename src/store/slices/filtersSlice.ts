// store/filtersSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { WritableDraft } from 'immer';

type PriceRange = [number, number];

export type FiltersState = {
  brand: string[];
  category: string[];
  discount: string[];
  rating: number[];
  price: PriceRange[];
  color: string[];
  size: string[];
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
  color: [],
  size: [],
};

export type ToggleableKeys = Exclude<keyof FiltersState, 'price'>;

type StringArrayKeys = Extract<
  {
    [K in keyof FiltersState]: FiltersState[K] extends string[] ? K : never;
  }[keyof FiltersState],
  string
>;

type NumberArrayKeys = Extract<
  {
    [K in keyof FiltersState]: FiltersState[K] extends number[] ? K : never;
  }[keyof FiltersState],
  string
>;

function isStringArrayKey(key: ToggleableKeys): key is StringArrayKeys {
  return ['brand', 'category', 'discount', 'color', 'size'].includes(
    key as string,
  );
}

function isNumberArrayKey(key: ToggleableKeys): key is NumberArrayKeys {
  return key === 'rating';
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    toggleFilter: (
      state,
      action: PayloadAction<{ key: ToggleableKeys; value: string | number }>,
    ) => {
      const { key, value } = action.payload;

      if (isStringArrayKey(key)) {
        const current = state[key];
        const strValue = String(value);
        state[key] = current.includes(strValue)
          ? current.filter((v) => v !== strValue)
          : [...current, strValue];
      } else if (isNumberArrayKey(key)) {
        const current = state[key];
        const numValue = Number(value);
        state[key] = current.includes(numValue)
          ? current.filter((v) => v !== numValue)
          : [...current, numValue];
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
    setFilterValues: <K extends keyof FiltersState>(
      state: WritableDraft<FiltersState>,
      action: PayloadAction<{ key: K; values: FiltersState[K] }>,
    ) => {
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
