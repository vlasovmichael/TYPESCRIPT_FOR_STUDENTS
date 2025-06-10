'use client';

import { useTranslations } from 'next-intl';
import Tabs from '@/components/Tabs/Tabs';
import { SliderWithPagination } from '@/components/Slider/Slider';
import { filterProductsByCategory } from '@/lib/filterProductsByCategory';
import { useProducts } from '@/hooks/useProducts';

const PRODUCTS_NEW_ARRIVAL = 8;
const PRODUCTS_BEST_SELLERS = 16;
const PRODUCTS_FEATURED = 24;
const PRODUCTS_SPECIAL_OFFER = 32;

export const Latest = () => {
  const t = useTranslations();

  const { products, loading } = useProducts();

  const categories = [
    'Wearable Technology',
    'Mobile Phones',
    'Smart Home Devices',
    'Gaming Consoles',
  ];

  const featuredProducts = filterProductsByCategory(products, categories);
  const productsNewArrival = featuredProducts.slice(0, PRODUCTS_NEW_ARRIVAL);
  const productsBestSellers = featuredProducts.slice(
    PRODUCTS_NEW_ARRIVAL,
    PRODUCTS_BEST_SELLERS,
  );
  const productsFeatured = featuredProducts.slice(
    PRODUCTS_BEST_SELLERS,
    PRODUCTS_FEATURED,
  );
  const productsSpecialOffer = featuredProducts.slice(
    PRODUCTS_FEATURED,
    PRODUCTS_SPECIAL_OFFER,
  );

  const LatestProducts = [
    {
      label: 'New Arrival',
      content: (
        <SliderWithPagination
          items={productsNewArrival}
          loading={loading}
          slidesPerView={8}
          variant="defaultWithOldPrice"
          useSlider={false}
        />
      ),
    },
    {
      label: 'Best Seller',
      content: (
        <SliderWithPagination
          items={productsBestSellers}
          loading={loading}
          slidesPerView={8}
          variant="defaultWithOldPrice"
          useSlider={false}
        />
      ),
    },
    {
      label: 'Featured',
      content: (
        <SliderWithPagination
          items={productsFeatured}
          loading={loading}
          slidesPerView={8}
          variant="defaultWithOldPrice"
          useSlider={false}
        />
      ),
    },
    {
      label: 'Special Offer',
      content: (
        <SliderWithPagination
          items={productsSpecialOffer}
          loading={loading}
          slidesPerView={8}
          variant="defaultWithOldPrice"
          useSlider={false}
        />
      ),
    },
  ];

  return (
    <section className="p-8">
      <h2 className="text-center mb-8">{t('leatestHeader')}</h2>
      <Tabs tabs={LatestProducts} />
    </section>
  );
};

export default Latest;
