'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setCurrency } from '../../store/slices/currencySlice';
import { useTranslations } from 'next-intl';

import CurrencySelector from '../CurrencySelector';
import Search from '../Search/Search';
import LanguageSelect from '../LanguageSelect';

import CartIcon from '@/components/icons/CartIcon';
import EmailIcon from '@/components/icons/EmailIcon';
import PhoneIcon from '@/components/icons/PhoneIcon';

import './Header.scss';

const navLinks = [
  { labelKey: 'navBarHome', href: '/' },
  { labelKey: 'navBarCatalog', href: '/products' },
];

export default function Header() {
  const currency = useSelector((state: RootState) => state.currency.value);
  const dispatch = useDispatch();

  const params = useParams();
  const pathname = usePathname();

  const locale = typeof params?.locale === 'string' ? params.locale : 'en';
  const t = useTranslations();

  const isActive = (href: string) =>
    pathname === `/${locale}${href === '/' ? '' : href}`;

  return (
    <header className="Header">
      <nav className="TopBar py-2">
        <div className="LayoutBox flex justify-between items-center max-w-6xl mx-auto">
          <div className="TopBar__info">
            <a className="TopBar__contact" href="">
              <EmailIcon className="" />
              mhhasanul@gmail.com
            </a>
            <a className="TopBar__contact" href="">
              <PhoneIcon className="" />
              (12345)67890
            </a>
          </div>
          <div className="TopBar__main flex items-center">
            <LanguageSelect />
            <CurrencySelector
              currency={currency}
              onChange={(value) => dispatch(setCurrency(value))}
            />
            <Link className="ml-3" href={`/${locale}/cart`}>
              <CartIcon className="" />
            </Link>
          </div>
        </div>
      </nav>
      <nav className="NavBar">
        <div className="LayoutBox flex justify-between items-center">
          <div className="space-x-4">
            <Link
              href={`/${locale}`}
              className="font-bold text-xl text-pink-600"
            >
              Hekto
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href}`}
                className={`NavBar__link ${
                  isActive(link.href) ? 'is-active' : ''
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
          <Search />
        </div>
      </nav>
    </header>
  );
}
