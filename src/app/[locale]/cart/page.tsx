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
  removeFromCart,
} from '@/store/slices/cartSlice';

import { CurrencyPrice } from '@/components/CurrencyPrice';

import '@/styles/Cart/index.scss';
import '@/styles/Button/index.scss';

export default function CartPage() {
  const { locale, t } = useLocaleAndTranslations();

  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const total = subtotal + 100;

  const handleChange = (id: string, value: number) => {
    if (!isNaN(value) && value >= 1) {
      dispatch(setQuantity({ id, quantity: value }));
    }
  };

  return (
    <div className="Cart">
      {items.length ? (
        <>
          {items.map((item) => (
            <div key={item.id}>
              {item.name} - <CurrencyPrice price={item.price} />
              <br />
              <button
                className="btn"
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
                className="border rounded"
              />
              <button
                className="btn"
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>
              <button
                className="btn"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
              <CurrencyPrice price={item.price * item.quantity} />
            </div>
          ))}

          <div className="Cart__summary">
            <hr />
            <h3>
              Subtotal: <CurrencyPrice price={subtotal} />
            </h3>
            <h2>
              Total: <CurrencyPrice price={total} />
            </h2>
          </div>
        </>
      ) : (
        <div className="LayoutBox">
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
  );
}
