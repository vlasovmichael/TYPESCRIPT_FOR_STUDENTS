// store/slices/sortSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FiltersState = {
  sortOrder: 'default' | 'price-asc' | 'price-dsc';
};

const initialState: FiltersState = {
  sortOrder: 'default',
};

const sortSlice = createSlice({
  name: 'sorting',
  initialState,
  reducers: {
    setSortOrder(
      state,
      action: PayloadAction<'default' | 'price-asc' | 'price-dsc'>,
    ) {
      state.sortOrder = action.payload;
    },
  },
});

export const { setSortOrder } = sortSlice.actions;
export default sortSlice.reducer;
