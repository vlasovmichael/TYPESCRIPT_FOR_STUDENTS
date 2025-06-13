'use client';

import { blogs } from '@/lib/data';
import BlogCard from '@/components/BlogCard/BlogCard';
import { useTranslations } from 'next-intl';
import styles from './styles/Blog.module.scss';

export const Blog = () => {
  const t = useTranslations();

  return (
    <section className={styles.Blog}>
      <div className="container mx-auto">
        <h2 className="text-center">{t('blogTitle')}</h2>

        <ul className={styles.Blog__list}>
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Blog;
