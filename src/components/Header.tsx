"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import LanguageSelect from "./LanguageSelect";
import CurrencySelector from "./CurrencySelector";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { setCurrency } from "@/lib/slices/currencySlice";

export default function Header() {
  const currency = useSelector((state: RootState) => state.currency.value);
  const dispatch = useDispatch();
  const params = useParams();
  const locale = typeof params?.locale === "string" ? params.locale : "en";

  return (
    <header className="bg-gray-100 p-4 shadow">
      <nav className="flex justify-between items-center max-w-6xl mx-auto">
        <Link href={`/${locale}`} className="font-bold text-xl text-pink-600">
          Hekto
        </Link>
        <div className="space-x-4">
          <Link href={`/${locale}/products`}>Catalog</Link>
          <Link href={`/${locale}/cart`}>Cart</Link>
          <CurrencySelector
            currency={currency}
            onChange={(value) => dispatch(setCurrency(value))}
          />
          <LanguageSelect />
        </div>
      </nav>
    </header>
  );
}
