// utils/filterProducts.ts
import { Product } from '@/types/SliderTypes';
import { FiltersState } from '@/store/slices/filtersSlice';

export const filterProducts = (
  products: Product[],
  filters: FiltersState,
  query: string,
  sortOrder: 'default' | 'price-asc' | 'price-dsc',
): Product[] => {
  const filtered = products
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => !filters.brand.length || filters.brand.includes(p.brand))
    .filter(
      (p) => !filters.category.length || filters.category.includes(p.category),
    )
    .filter(
      (p) =>
        filters.rating.length === 0 ||
        filters.rating.includes(Math.round(p.rating.value)),
    )
    .filter(
      (p) =>
        !filters.discount.length ||
        filters.discount.includes(String(p.discountPercentage)),
    )
    .filter((p) => {
      if (!Array.isArray(filters.price) || filters.price.length === 0)
        return true;
      return filters.price.some(([min, max]) => {
        if (max == null) return p.price >= min;
        return p.price >= min && p.price <= max;
      });
    });

  switch (sortOrder) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-dsc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'default':
    default:
      return filtered;
  }
};

export default filterProducts;
