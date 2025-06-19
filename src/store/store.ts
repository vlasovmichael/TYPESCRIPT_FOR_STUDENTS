// src/store/store.ts
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import paginationSlice from './slices/paginationSlice';
import currencyReducer from './slices/currencySlice';
import filtersReducer from './slices/filtersSlice';
import searchReducer from './slices/searchSlice';
import layoutReducer from './slices/layoutSlice';
import cartReducer from './slices/cartSlice';
import sortSlice from './slices/sortSlice';

const rootReducer = combineReducers({
  pagination: paginationSlice,
  currency: currencyReducer,
  filters: filtersReducer,
  search: searchReducer,
  layout: layoutReducer,
  sorting: sortSlice,
  cart: cartReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['currency', 'cart', 'layout', 'pagination', 'filters', 'sorting'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
