'use client';

import { useEffect, useState } from 'react';
import { getProducts } from '@/api/getProducts';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | Error>(null);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data.products);
        setError(null);
      })
      .catch((err) => {
        console.error('Failed to fetch products:', err);
        setError(err);
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
};
