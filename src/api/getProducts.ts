// src/api/getProducts.ts
export async function getProducts() {
  const res = await fetch(
    'https://raw.githubusercontent.com/vlasovmichael/gd-landing/refs/heads/mvlasov/landing-page/main/product-data.json',
  );
  return res.json();
}
