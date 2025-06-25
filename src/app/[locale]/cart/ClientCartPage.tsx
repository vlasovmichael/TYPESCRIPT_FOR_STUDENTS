'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import CartEmpty from './CartEmpty';
import CartSummary from './CartSummary';
import CartList from './CartList';
import styles from './Cart.module.scss';

export default function ClientCartPage() {
  const items = useSelector((state: RootState) => state.cart.items);

  return (
    <main className={styles.Cart}>
      <div className="custom-container">
        {items.length ? (
          <div className={styles.Cart__wrapper}>
            <CartList />
            <CartSummary />
          </div>
        ) : (
          <CartEmpty />
        )}
      </div>
    </main>
  );
}
