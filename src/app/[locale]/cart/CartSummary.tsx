'use client';

import { useTranslations } from 'next-intl';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { RootState } from '@/store/store';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '@/store/slices/cartSlice';
import classNames from 'classnames';
import styles from './Cart.module.scss';

const SHIPPING_COST_USD = 100;

export const CartSummary = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const total = subtotalPrice + SHIPPING_COST_USD;

  return (
    <div className={styles.Cart__summary}>
      <div className={styles.Cart__recap}>
        <ul>
          <li>
            <span>{t('CartSubtotal')}:</span>
            <span>
              <CurrencyPrice price={subtotalPrice} />
            </span>
          </li>
          <li>
            <span>{t('CartTotal')}:</span>
            <span>
              <CurrencyPrice price={total} />
            </span>
          </li>
          <li>
            <span>{t('CartShipping')}</span>
            <span>
              <CurrencyPrice price={SHIPPING_COST_USD} />
            </span>
          </li>
        </ul>
        <button className={classNames(styles.Cart__checkOut, 'btn')}>
          {t('CartCheckOut')}
        </button>
      </div>

      <button
        onClick={() => dispatch(clearCart())}
        className={styles.Cart__clear}
      >
        {t('CartClear')}
      </button>
    </div>
  );
};

export default CartSummary;
