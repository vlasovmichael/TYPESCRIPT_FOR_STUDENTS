import { useProductData } from './useProductData';

export const useFilters = () => {
  const {
    data: filters,
    loading,
    error,
  } = useProductData((data) => data.filters);
  return { filters: filters || {}, loading, error };
};
