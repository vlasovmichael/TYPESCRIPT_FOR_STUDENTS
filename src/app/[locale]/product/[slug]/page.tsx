import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import { CurrencyPrice } from "@/components/CurrencyPrice";

type Props = { params: { slug: string } };

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) return notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <img
        src={product.image}
        alt={product.name}
        className="w-full rounded-lg mb-6"
      />
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-pink-600 text-xl">
        <CurrencyPrice price={product.price} />
      </p>
      <p className="mt-4">{product.description}</p>
    </div>
  );
}
