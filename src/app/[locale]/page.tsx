import Hero from './home/Hero';
import Featured from './home/Featured';

export default function Home() {
  return (
    <main className="p-8">
      {/* <section>
        <h2 className="text-2xl mb-4">Popular</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
            {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section> */}
      <Hero />
      <Featured />
    </main>
  );
}
