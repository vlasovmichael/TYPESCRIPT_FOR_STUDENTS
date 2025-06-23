import type { Currency } from '@/lib/format';

type Props = {
  currency: Currency;
  onChange: (value: Currency) => void;
};

export default function CurrencySelector({ currency, onChange }: Props) {
  return (
    <select
      value={currency}
      onChange={(e) => onChange(e.target.value as Currency)}
      className="p-2"
    >
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
    </select>
  );
}
