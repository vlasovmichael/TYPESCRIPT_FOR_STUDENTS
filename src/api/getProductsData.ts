// src/api/getProductsData.ts
import { Product } from '@/types/SliderTypes';
import { FiltersType } from '@/types/FiltersType';

export type APIResponse = {
  filters: FiltersType;
  products: Product[];
};

export async function getProductsData(): Promise<APIResponse> {
  const res = await fetch(
    'https://raw.githubusercontent.com/vlasovmichael/gd-landing/refs/heads/mvlasov/landing-page/main/product-data.json',
  );

  if (!res.ok) {
    throw new Error('Failed to fetch products data');
  }

  const data = await res.json();

  return data as APIResponse;
}
