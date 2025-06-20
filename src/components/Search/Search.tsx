'use client';

import React, { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { setQuery } from '@/store/slices/searchSlice';
import { useProducts } from '@/hooks/useProducts';
import { useTranslations } from 'next-intl';
import Autocomplete, {
  AutocompleteHandle,
} from '@/components/Autocomplete/Autocomplete';
import SearchIcon from '@/components/icons/SearchIcon';

import '@/styles/Button/index.scss';
import styles from './Search.module.scss';
import classNames from 'classnames';

export default function Search() {
  const dispatch = useDispatch();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();

  const { products } = useProducts();
  const productNames = products.map((p) => p.name);

  const autocompleteRef = useRef<AutocompleteHandle>(null);

  const performSearch = (query: string) => {
    dispatch(setQuery(query));
    router.push(`/${locale}/products?search=${encodeURIComponent(query)}`);
    autocompleteRef.current?.clear(); // clear input
  };

  const onSelect = (item: string) => {
    performSearch(item);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = autocompleteRef.current?.getInput();
    if (query?.trim()) {
      performSearch(query);
    }
  };

  return (
    <form className={styles.Search} onSubmit={onSubmit}>
      <Autocomplete
        ref={autocompleteRef}
        data={productNames}
        onSelect={onSelect}
        className={styles.Search__input}
        placeholder={t('searchPlaceholder')}
      />
      <button
        type="submit"
        aria-label="Search"
        className={classNames(styles.Search__button, 'btn')}
      >
        <SearchIcon className={styles.Search__icon} />
      </button>
    </form>
  );
}
