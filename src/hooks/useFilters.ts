// src/hooks/useFilters.ts
import { useProductData } from './useProductData';
import { FiltersType } from '@/types/FiltersType';

export const useFilters = () => {
  const {
    data: filters,
    loading,
    error,
  } = useProductData((data) => data.filters);
  return { filters: filters || ({} as FiltersType), loading, error };
};
