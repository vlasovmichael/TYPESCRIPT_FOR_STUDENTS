'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '@/store/slices/searchSlice';
import { useTranslations } from 'next-intl';

import SearchIcon from '@/components/icons/SearchIcon';

import '@/styles/Button/index.scss';
import styles from './Search.module.scss';
import classNames from 'classnames';

export default function Search() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const t = useTranslations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setQuery(input));
  };

  return (
    <form className={styles.Search} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.Search__input}
        placeholder={t('searchPlaceholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className={classNames(styles.Search__button, 'btn')}
      >
        <SearchIcon className={styles.Search__icon} />
      </button>
    </form>
  );
}
