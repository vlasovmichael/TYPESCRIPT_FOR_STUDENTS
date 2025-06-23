// src/hooks/useProducts.ts
import { useProductData } from './useProductData';

export const useProducts = () => {
  const {
    data: products,
    loading,
    error,
  } = useProductData((data) => data.products);
  return { products: products || [], loading, error };
};
