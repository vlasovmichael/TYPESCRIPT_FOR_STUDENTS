'use client";';

import Link from 'next/link';
import Image from 'next/image';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import { Blog } from '@/types/BlogTypes';
import { formattedDate } from '@/lib/utils';
import PenIcon from '@/components/icons/PenIcon';
import CalendarIcon from '@/components/icons/CalendarIcon';
import classNames from 'classnames';
import styles from './BlogCard.module.scss';

export default function ProductCard({ blog }: { blog: Blog }) {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <li className={styles.BlogCard__item}>
      <Image
        src={blog.image}
        className={styles.BlogCard__image}
        alt={blog.title}
        width={387}
        height={286}
      />
      <div className={styles.BlogCard__content}>
        <header className={styles.BlogCard__header}>
          <span className={styles.BlogCard__author}>
            <PenIcon />
            {blog.author}
          </span>
          <span className={styles.BlogCard__date}>
            <CalendarIcon />
            {formattedDate(blog.date, locale)}
          </span>
        </header>
        <h3 className={classNames(styles.BlogCard__title, 'subtitle')}>
          {t(`blog.${blog.title}`)}
        </h3>
        <p className={styles.BlogCard__description}>{blog.description}</p>
        <Link href="#" className={styles.BlogCard__button}>
          {t(`blog.${blog.button}`)}
        </Link>
      </div>
    </li>
  );
}
