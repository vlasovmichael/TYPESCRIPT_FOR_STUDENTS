import { useProductData } from './useProductData';
import { Product } from '@/types/SliderTypes';

export const useProducts = () => {
  const { data, loading, error } = useProductData(
    (data) => data.products as Product[],
  );
  return { products: data || [], loading, error };
};
