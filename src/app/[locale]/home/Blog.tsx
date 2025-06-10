'use client';

import { blogs } from '@/lib/data';
import BlogCard from '@/components/BlogCard';

import { useTranslations } from 'next-intl';

export const Blog = () => {
  const t = useTranslations();

  return (
    <section className="p-8">
      <h2 className="text-center">{t('blogTitle')}</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default Blog;
