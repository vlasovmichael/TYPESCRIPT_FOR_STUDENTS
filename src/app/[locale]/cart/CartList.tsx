'use client';

import Image from 'next/image';
import { CurrencyPrice } from '@/components/CurrencyPrice';
import { RootState } from '@/store/store';
import {
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
} from '@/store/slices/cartSlice';
import { useSelector, useDispatch } from 'react-redux';
import classNames from 'classnames';
import styles from './Cart.module.scss';

export const CartSummary = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const handleChange = (id: string, value: number) => {
    if (!isNaN(value) && value >= 1) {
      dispatch(setQuantity({ id, quantity: value }));
    }
  };

  return (
    <ul className={styles.Cart__list}>
      {items.map((item) => (
        <li key={item.id} className={styles.Cart__item}>
          <div className={styles.Cart__image}>
            <Image
              src={item.imageSet[0]}
              alt={item.name}
              width={149}
              height={104}
            />
            <div className={styles.Cart__info}>
              <span className={classNames(styles.Cart__name, 'subtitle')}>
                {item.name}
              </span>
              <span className={styles.Cart__price}>
                <CurrencyPrice price={item.price} />
              </span>
            </div>
          </div>
          <div className={styles.Cart__handle}>
            <div className={styles.Cart__group}>
              <button
                className={classNames(
                  styles.Cart__button,
                  styles['Cart__button--minus'],
                )}
                disabled={item.quantity === 1}
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>
              <input
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  handleChange(item.id, parseInt(e.target.value))
                }
                type="number"
                className={styles.Cart__input}
              />
              <button
                className={classNames(
                  styles.Cart__button,
                  styles['Cart__button--plus'],
                )}
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>
            </div>
            <span
              className={classNames(
                styles.Cart__price,
                styles['Cart__price--priceTotal'],
              )}
            >
              <CurrencyPrice price={item.price * item.quantity} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CartSummary;
