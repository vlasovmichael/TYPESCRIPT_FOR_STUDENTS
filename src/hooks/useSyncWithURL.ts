'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilterValues, ToggleableKeys } from '@/store/slices/filtersSlice';
import {
  setCurrentPage,
  setItemsPerPage,
} from '@/store/slices/paginationSlice';
import { setSortOrder } from '@/store/slices/sortSlice';

export function useSyncWithURL() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  const itemsPerPage = useAppSelector((state) => state.pagination.itemsPerPage);
  const sortOrder = useAppSelector((state) => state.sorting.sortOrder);

  const searchParams = useSearchParams();
  const router = useRouter();
  const hasSynced = useRef(false);

  useEffect(() => {
    if (hasSynced.current) return;

    const keys: ToggleableKeys[] = ['brand', 'category', 'discount', 'rating'];

    keys.forEach((key) => {
      const raw = searchParams.get(key);
      if (!raw) return;

      const parts = raw
        .split(',')
        .map((v) => v.trim())
        .filter((v) => v !== '');

      let values: string[] | number[];
      if (key === 'rating') {
        values = parts
          .map((v) => Number(v))
          .filter((n): n is number => !isNaN(n));
      } else {
        values = parts;
      }

      if (values.length) {
        dispatch(setFilterValues({ key, values }));
      }
    });

    const pageRaw = searchParams.get('page');
    const pageNum = pageRaw ? Number(pageRaw) : NaN;
    if (!isNaN(pageNum) && pageNum > 0) {
      dispatch(setCurrentPage(pageNum));
    }

    const perPageRaw = searchParams.get('perPage');
    const perPageNum = perPageRaw ? Number(perPageRaw) : NaN;
    if (!isNaN(perPageNum) && perPageNum > 0) {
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
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (!hasSynced.current) return;

    const params: string[] = [];

    Object.entries(filters).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        const encodedList = (values as Array<string | number>)
          .map((v) => encodeURIComponent(String(v)))
          .join(',');
        params.push(`${key}=${encodedList}`);
      }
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
