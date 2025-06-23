'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '@/store/slices/searchSlice';
import { useTranslations } from 'next-intl';

import SearchIcon from '@/components/icons/SearchIcon';

// import '@/styles/search.scss';

export default function Search() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const t = useTranslations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setQuery(input));
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search__input"
        placeholder={t('searchPlaceholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" className="search__button">
        <SearchIcon />
      </button>
    </form>
  );
}
