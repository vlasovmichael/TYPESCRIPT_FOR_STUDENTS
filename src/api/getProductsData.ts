import { Product } from '@/types/SliderTypes';
import { FiltersType } from '@/types/FiltersType';

export type APIResponse = {
  filters: FiltersType;
  products: Product[];
};

export async function getProductsData(): Promise<APIResponse> {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL!);

    if (!res.ok) {
      throw new Error(
        `Failed to fetch products data: ${res.status} ${res.statusText}`,
      );
    }

    const data = await res.json();
    return data as APIResponse;
  } catch (error) {
    console.error('Error in getProductsData:', error);
    throw error instanceof Error
      ? error
      : new Error('Unknown error occurred while fetching products data');
  }
}
