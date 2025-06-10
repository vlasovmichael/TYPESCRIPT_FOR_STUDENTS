import { Product } from '@/types/SliderTypes';

export const filterProductsByCategory = (
  products: Product[],
  categories: string[],
) => {
  return products.filter((product) => categories.includes(product.category));
};
