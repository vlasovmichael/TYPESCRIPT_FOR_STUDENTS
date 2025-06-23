// src/hooks/useSyncFiltersWithURL.ts
'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilterValues } from '@/store/slices/filtersSlice';
import {
  setCurrentPage,
  setItemsPerPage,
} from '@/store/slices/paginationSlice';
import { setSortOrder } from '@/store/slices/sortSlice';

// Only these keys are synced via URL:
type ToggleableKeys = 'brand' | 'category' | 'discount' | 'rating';

export function useSyncWithURL() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);
  const sortOrder = useAppSelector((state) => state.sorting.sortOrder);

  const searchParams = useSearchParams();
  const router = useRouter();
  const hasSynced = useRef(false);

  // On mount: read URL params once and dispatch initial filter values, page, perPage, sort
  useEffect(() => {
    if (hasSynced.current) return;

    // Read brand/category/discount/rating from URL
    const keys: ToggleableKeys[] = ['brand', 'category', 'discount', 'rating'];
    keys.forEach((key) => {
      const raw = searchParams.get(key);
      if (!raw) return;
      const parts = raw
        .split(',')
        .map((v) => v.trim())
        .filter((v) => v !== '');
      if (parts.length === 0) return;

      let values: string[] | number[];
      if (key === 'rating') {
        values = parts
          .map((v) => {
            const n = Number(v);
            return isNaN(n) ? null : n;
          })
          .filter((v): v is number => v !== null);
      } else {
        values = parts;
      }
      if (values.length > 0) {
        dispatch(setFilterValues({ key, values } as any));
      }
    });

    // Page
    const pageRaw = searchParams.get('page');
    const pageNum = pageRaw ? Number(pageRaw) : NaN;
    if (!isNaN(pageNum) && pageNum > 0) {
      dispatch(setCurrentPage(pageNum));
    }
    // perPage
    const perPageRaw = searchParams.get('perPage');
    const perPageNum = perPageRaw ? Number(perPageRaw) : NaN;
    if (!isNaN(perPageNum) && perPageNum > 0) {
      dispatch(setItemsPerPage(perPageNum));
    }
    // sort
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
    // We include searchParams in deps so that when first available, effect runs; but guard prevents re-run
  }, [searchParams, dispatch]);

  // On filters/page/perPage/sort change: update URL if different
  useEffect(() => {
    if (!hasSynced.current) return;

    const params: string[] = [];
    // Only include non-empty arrays in URL
    Object.entries(filters).forEach(([key, values]) => {
      if (!Array.isArray(values) || values.length === 0) return;
      const joined = values.join(',');
      params.push(`${key}=${encodeURIComponent(joined)}`);
    });
    params.push(`page=${currentPage}`);
    params.push(`perPage=${itemsPerPage}`);
    params.push(`sort=${encodeURIComponent(sortOrder)}`);

    const queryString = params.join('&');
    const currentQS =
      typeof window !== 'undefined' ? window.location.search.slice(1) : '';
    if (currentQS !== queryString) {
      router.replace(`?${queryString}`, { scroll: false });
    }
  }, [filters, currentPage, itemsPerPage, sortOrder, router]);
}
