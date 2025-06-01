"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { formatPrice } from "@/lib/format";

export function CurrencyPrice({ price }: { price: number }) {
  const currency = useSelector((state: RootState) => state.currency.value);
  return (
    <p className="text-pink-600 text-xl">{formatPrice(price, currency)}</p>
  );
}
