import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilterValues } from '@/store/slices/filtersSlice';
import { setCurrentPage } from '@/store/slices/paginationSlice';

type ToggleableKeys = 'brand' | 'category' | 'rating' | 'discount';

export function useSyncFiltersWithURL() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasSynced = useRef(false);
  const currentPage = useAppSelector((state) => state.pagination.currentPage);

  useEffect(() => {
    const keys: ToggleableKeys[] = ['brand', 'category', 'discount', 'rating'];

    const newFilters: Partial<Record<ToggleableKeys, any>> = {};

    keys.forEach((key) => {
      const raw = searchParams.get(key);
      if (!raw) return;

      newFilters[key] = raw
        .split(',')
        .map((value) => (key === 'rating' ? Number(value) : value));
    });

    dispatch(setFilterValues(newFilters));

    const pageRaw = searchParams.get('page');
    const pageNum = pageRaw ? Number(pageRaw) : 1;
    if (!isNaN(pageNum) && pageNum > 0) {
      dispatch(setCurrentPage(pageNum));
    }

    hasSynced.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const params: string[] = [];

    Object.entries(filters).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        params.push(`${key}=${values.join(',')}`);
      }
    });
    params.push(`page=${currentPage}`);

    const queryString = params.join('&');
    router.replace(`?${queryString}`, { scroll: false });
  }, [filters, currentPage, router]);
}
