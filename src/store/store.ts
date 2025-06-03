// lib/store.ts
import { configureStore } from '@reduxjs/toolkit';
import currencyReducer from './slices/currencySlice';
import searchReducer from './slices/searchSlice';

export const store = configureStore({
  reducer: {
    currency: currencyReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
