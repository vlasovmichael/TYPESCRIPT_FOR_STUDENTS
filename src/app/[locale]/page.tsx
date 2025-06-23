import TopCategories from './home/TopCategories';
import NewsLetter from './home/NewsLetter';
import Discount from './home/Discount';
import Featured from './home/Featured';
import Trending from './home/Trending';
import Unique from './home/Unique';
import Latest from './home/Latest';
import Blog from './home/Blog';
import Hero from './home/Hero';

const Home = () => {
  return (
    <main>
      <Hero />
      <Featured />
      <Latest />
      <Unique />
      <Trending />
      <Discount />
      <TopCategories />
      <NewsLetter />
      <Blog />
    </main>
  );
};

export default Home;

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pl' }];
}
