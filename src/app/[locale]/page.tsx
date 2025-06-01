"use client";

import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations();

  return (
    <main className="p-8">
      <h1 className="text-center text-3xl mb-8">{t("welcome")}</h1>

      <section>
        <h2 className="text-2xl mb-4">Popular</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
