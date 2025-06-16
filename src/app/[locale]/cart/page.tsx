'use client';

import { useLocaleAndTranslations } from '@/hooks/useLocaleAndTranslations';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import {
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
  clearCart,
} from '@/store/slices/cartSlice';
import { CurrencyPrice } from '@/components/CurrencyPrice';

import '@/styles/Cart/index.scss';
import '@/styles/Button/index.scss';
import styles from './Cart.module.scss';
import classNames from 'classnames';

const SHIPPING = 100;

export default function CartPage() {
  const { locale, t } = useLocaleAndTranslations();

  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const total = subtotal + SHIPPING;

  const handleChange = (id: string, value: number) => {
    if (!isNaN(value) && value >= 1) {
      dispatch(setQuantity({ id, quantity: value }));
    }
  };

  return (
    <div className="Cart">
      <div className="container mx-auto">
        {items.length ? (
          <div className={styles.Cart__wrapper}>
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
                      <span
                        className={classNames(styles.Cart__name, 'subtitle')}
                      >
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
                    {/* <button
                      className="btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button> */}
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

            <div className={styles.Cart__summary}>
              <div className={styles.Cart__recap}>
                <ul>
                  <li>
                    <span>{t('CartSubtotal')}:</span>
                    <span>
                      <CurrencyPrice price={subtotal} />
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
                      <CurrencyPrice price={100} />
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
          </div>
        ) : (
          <div className={styles.Cart__empty}>
            <Image
              src="/assets/empty-cart.jpg"
              className="Cart__empty-image"
              alt="Site logo"
              width={387}
              height={286}
            />
            <h3>{t('emptyCart')}</h3>
            <Link className="btn" href={`/${locale}/products`}>
              {t('emptyCartButton')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
