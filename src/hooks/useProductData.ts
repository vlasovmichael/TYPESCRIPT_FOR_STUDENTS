// src/hooks/useProductData.ts
'use client';

import { useEffect, useState } from 'react';
import { getProductsData, APIResponse } from '@/api/getProductsData';

export const useProductData = <T>(selector: (data: APIResponse) => T) => {
  const [rawData, setRawData] = useState<APIResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | Error>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProductsData();
        setRawData(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch products data:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setRawData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const data = rawData ? selector(rawData) : null;

  return { data, loading, error };
};
