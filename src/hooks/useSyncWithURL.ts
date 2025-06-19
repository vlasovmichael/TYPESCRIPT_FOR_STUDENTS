import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilterValues } from '@/store/slices/filtersSlice';
import {
  setCurrentPage,
  setItemsPerPage,
} from '@/store/slices/paginationSlice';
import { setSortOrder } from '@/store/slices/sortSlice';

type ToggleableKeys = 'brand' | 'category' | 'rating' | 'discount';

export function useSyncFiltersWithURL() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);
  const sortOrder = useAppSelector((state) => state.sorting.sortOrder);
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasSynced = useRef(false);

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

    const perPageRaw = searchParams.get('perPage');
    const perPageNum = perPageRaw ? Number(perPageRaw) : null;
    if (perPageNum && !isNaN(perPageNum)) {
      dispatch(setItemsPerPage(perPageNum));
    }

    const sortRaw = searchParams.get('sort');
    if (
      sortRaw === 'price-asc' ||
      sortRaw === 'price-dsc' ||
      sortRaw === 'default'
    ) {
      dispatch(setSortOrder(sortRaw));
    } else {
      dispatch(setSortOrder('default'));
    }

    hasSynced.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hasSynced.current) return;

    const params: string[] = [];

    Object.entries(filters).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        params.push(`${key}=${values.join(',')}`);
      }
    });

    params.push(`page=${currentPage}`);
    params.push(`perPage=${itemsPerPage}`);
    params.push(`sort=${sortOrder}`);

    const queryString = params.join('&');
    router.replace(`?${queryString}`, { scroll: false });
  }, [filters, currentPage, itemsPerPage, sortOrder, router]);
}
