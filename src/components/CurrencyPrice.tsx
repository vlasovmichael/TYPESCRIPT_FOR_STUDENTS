'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { formatPrice } from '@/lib/format';

export function CurrencyPrice({ price }: { price: number }) {
  const currency = useSelector((state: RootState) => state.currency.value);
  return formatPrice(price, currency);
}
