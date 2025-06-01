import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
