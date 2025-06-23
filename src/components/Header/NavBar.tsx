'use client';

import Link from 'next/link';
import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import { usePathname } from 'next/navigation';
import Search from '../Search/Search';
import LogoIcon from '@/components/icons/LogoIcon';
import classNames from 'classnames';
import styles from './Header.module.scss';

const navLinks = [
  { labelKey: 'navBarHome', href: '/' },
  { labelKey: 'navBarCatalog', href: '/products' },
];

const NavBar = () => {
  const { locale, t } = useLocaleAndTranslations();
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === `/${locale}${href === '/' ? '' : href}`;

  return (
    <nav className={styles.NavBar}>
      <div className="container mx-auto flex justify-between items-center">
        <div className="space-x-4 flex items-center">
          <Link
            href={`/${locale}`}
            aria-label="Site logo"
            className={styles.NavBar__logo}
          >
            <LogoIcon />
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`/${locale}${link.href}`}
              className={classNames(styles.NavBar__link, {
                [styles['is-active']]: isActive(link.href),
              })}
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </div>
        <Search />
      </div>
    </nav>
  );
};

export default NavBar;
