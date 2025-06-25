'use client';

import Link from 'next/link';
import { footerData, footerSocials } from '@/lib/data';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import LogoIcon from '@/components/icons/LogoIcon';
import classNames from 'classnames';
import styles from './Footer.module.scss';
import searchStyles from '../Search/Search.module.scss';

export default function Footer() {
  const { locale, t } = useLocaleAndTranslations();

  return (
    <footer className={styles.Footer}>
      <div className={classNames(styles.Footer__top)}>
        <div className={classNames(styles.Footer__main, 'custom-container')}>
          <div className={styles.Footer__info}>
            <Link
              href={`/${locale}`}
              aria-label="Site logo footer"
              className={styles.Footer__logo}
            >
              <LogoIcon />
            </Link>
            <form className={searchStyles.Search}>
              <input
                type="text"
                className={searchStyles.Search__input}
                placeholder={t('footerPlaceholder')}
              />
              <button
                type="submit"
                className={classNames(searchStyles.Search__button, 'btn')}
              >
                {t('signUp')}
              </button>
            </form>
            <Link
              href="https://www.google.com/maps?q=17+Princess+Road,+London,+Greater+London+NW1+8JR,+UK"
              target="_blank"
              className={styles.Footer__address}
            >
              {t('footerAddress')}
            </Link>
          </div>
          <div
            className={classNames(
              styles.Footer__content,
              'flex flex-grow justify-between',
            )}
          >
            {footerData.map((column) => (
              <div key={column.id} className={styles.Footer__column}>
                <div
                  className={classNames(styles.Footer__subtitle, 'subtitle')}
                >
                  {t(`footer.${column.title}`)}
                </div>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.text}>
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
        </div>
      </div>
      <div className={classNames(styles.Footer__bottom, 'py-4')}>
        <div
          className={classNames(styles.Footer__container, 'custom-container')}
        >
          <span>©Webecy - {t('footerBottomDev')}</span>
          <ul className={styles.Footer__list}>
            {footerSocials.map(({ href, icon: Icon, label }) => (
              <li key={label} className="ml-5">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
