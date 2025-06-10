import Hero from './home/Hero';
import Featured from './home/Featured';
import TopCategories from './home/TopCategories';
import Discount from './home/Discount';
import Unique from './home/Unique';
import Trending from './home/Trending';
import NewsLetter from './home/NewsLetter';
import Latest from './home/Latest';
import Blog from './home/Blog';

const Home = () => {
  return (
    <main className="">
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
