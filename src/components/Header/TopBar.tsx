'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setCurrency } from '@/store/slices/currencySlice';

import CurrencySelector from '../CurrencySelector';
import LanguageSelect from '../LanguageSelect';

import CartIcon from '@/components/icons/CartIcon';
import EmailIcon from '@/components/icons/EmailIcon';
import PhoneIcon from '@/components/icons/PhoneIcon';

import classNames from 'classnames';
import styles from './Header.module.scss';

const TopBar = () => {
  const currency = useSelector((state: RootState) => state.currency.value);
  const totalCount = useSelector((state: RootState) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity, 0),
  );

  const dispatch = useDispatch();

  const params = useParams();

  const locale = typeof params?.locale === 'string' ? params.locale : 'en';

  return (
    <nav className={classNames(styles.TopBar)}>
      <div className="LayoutBox flex justify-between items-center max-w-6xl mx-auto">
        <div className={styles.TopBar__info}>
          <Link
            className={styles.TopBar__contact}
            href="mailto:mhhasanul@gmail.com"
          >
            <EmailIcon className="" />
            mhhasanul@gmail.com
          </Link>
          <Link className={styles.TopBar__contact} href="tel:+1234567890">
            <PhoneIcon className="" />
            (12345)67890
          </Link>
        </div>
        <div className="TopBar__main flex items-center">
          <LanguageSelect />
          <CurrencySelector
            currency={currency}
            onChange={(value) => dispatch(setCurrency(value))}
          />
          <Link className={styles.TopBar__cart} href={`/${locale}/cart`}>
            <CartIcon className="" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                {totalCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default TopBar;
