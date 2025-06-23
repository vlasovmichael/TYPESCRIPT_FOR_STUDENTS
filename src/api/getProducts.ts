// src/api/getProducts.ts
import { getProductsData } from './getProductsData';
import { Product } from '@/types/SliderTypes';

export async function getProducts(): Promise<Product[]> {
  const data = await getProductsData();
  return data.products;
}
