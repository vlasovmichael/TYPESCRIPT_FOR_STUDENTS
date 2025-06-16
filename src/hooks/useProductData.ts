import { useEffect, useState } from 'react';
import { getProducts } from '@/api/getProducts';
import { Product } from '@/types/SliderTypes';
import { FiltersType } from '@/types/FiltersType';

type APIResponse = {
  filters: FiltersType;
  products: Product[];
};

export const useProductData = <T>(selector: (data: APIResponse) => T) => {
  const [rawData, setRawData] = useState<APIResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | Error>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setRawData(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setRawData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const data = rawData ? selector(rawData) : null;

  return { data, loading, error };
};
