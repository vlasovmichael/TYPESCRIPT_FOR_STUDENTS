export type Currency = "USD" | "EUR";

export function formatPrice(price: number, currency: Currency): string {
  const exchangeRates = {
    USD: 1,
    EUR: 0.88,
  };

  const convertedPrice = price * exchangeRates[currency];

  const config = {
    USD: { locale: "en-US", currency: "USD" },
    EUR: { locale: "en-IE", currency: "EUR" },
  }[currency];

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
  }).format(convertedPrice);
}
