'use client';

import { useTranslations } from 'next-intl';

import styles from './styles/NewsLetter.module.scss';

export const NewsLetter = () => {
  const t = useTranslations();

  return (
    <section className={styles.NewsLetter}>
      <h2 className="text-center">{t('newsLetterTitle')}</h2>
      <button className="btn">{t('Subscribe')}</button>
    </section>
  );
};

export default NewsLetter;
