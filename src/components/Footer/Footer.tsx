'use client';

import { footerData, footerSocials } from '@/lib/data';
import Link from 'next/link';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import LogoIcon from '@/components/icons/LogoIcon';
import SearchIcon from '@/components/icons/SearchIcon';
import classNames from 'classnames';
import styles from './Footer.module.scss';
import searchStyles from '../Search/Search.module.scss';

export default function Footer() {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <footer className={styles.Footer}>
      <div className="">
        <Link href={`/${locale}`} className={styles.Footer__logo}>
          <LogoIcon />
        </Link>
        <form className={searchStyles.Search}>
          <input
            type="text"
            className={searchStyles.Search__input}
            placeholder={t('searchPlaceholder')}
          />
          <button
            type="submit"
            className={classNames(searchStyles.Search__button, 'btn')}
          >
            <SearchIcon className={searchStyles.Search__icon} />
          </button>
        </form>
        <Link
          href="https://www.google.com/maps?q=17+Princess+Road,+London,+Greater+London+NW1+8JR,+UK"
          target="_blank"
          className={styles.Footer__address}
        >
          17 Princess Road, London, Greater London NW1 8JR, UK
        </Link>
      </div>
      <div className="flex">
        {footerData.map((column) => (
          <div key={column.title}>
            <h3 className="font-bold mb-2">{t(`footer.${column.title}`)}</h3>
            <ul className="space-y-1">
              {column.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 hover:underline"
                  >
                    {t(`footer.${link.text}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div>
        <span>©Webecy - All Rights Reserved</span>
        {footerSocials.map(({ href, icon: Icon, label }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-gray-600 hover:text-pink-500 transition"
            >
              <Icon className="w-12 h-12" />
            </a>
          </li>
        ))}
      </div>
    </footer>
  );
}
