'use client";';

import Link from 'next/link';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import Image from 'next/image';
import { Blog } from '@/types/BlogTypes';
import { formattedDate } from '@/lib/utils';

export default function ProductCard({ blog }: { blog: Blog }) {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <Link href="#" className="border rounded-xl p-4 hover:shadow-lg transition">
      <Image
        src={blog.image}
        className="w-full rounded-lg mb-6"
        alt={blog.title}
        width={387}
        height={286}
      />
      <h3 className="font-semibold text-lg">{blog.author}</h3>
      <p className="text-pink-600 font-bold">
        {formattedDate(blog.date, locale)}
      </p>
      <p className="text-pink-600 font-bold">{t(`blog.${blog.title}`)}</p>
      <p className="text-pink-600 font-bold">{blog.description}</p>
      <button className="">{t(`blog.${blog.button}`)}</button>
    </Link>
  );
}
