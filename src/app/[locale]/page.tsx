'use client';

import { useProducts } from '@/hooks/useProducts';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';

import Hero from './home/Hero';
import Featured from './home/Featured';
import TopCategories from './home/TopCategories';
import Discount from './home/Discount';
import Unique from './home/Unique';
import Trending from './home/Trending';
import NewsLetter from './home/NewsLetter';
import Latest from './home/Latest';
import Blog from './home/Blog';

const AMOUNT_OF_SLIDES = 1;

const Home = () => {
  const { products } = useProducts();
  const categories = ['Laptops', 'Smartphones', 'Tablets', 'Audio Equipment'];
  const featuredProducts = filterProductsByCategory(products, categories);
  const productsToRender = featuredProducts.slice(0, AMOUNT_OF_SLIDES);

  return (
    <main className="">
      <Hero />
      <Featured />
      <Latest />
      <Unique products={productsToRender} />
      <Trending />
      <Discount />
      <TopCategories />
      <NewsLetter />
      <Blog />
    </main>
  );
};

export default Home;
