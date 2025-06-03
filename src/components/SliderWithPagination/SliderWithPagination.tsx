'use client';

import Slider from 'react-slick';
import Image from 'next/image';
import { useState } from 'react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { Skeleton } from '@/components/ui/Skeleton';

import { getSafeImageUrl } from '@/lib/utils';
import { CurrencyPrice } from '@/components/CurrencyPrice';

type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  wasPrice: number;
  isSale: boolean;
  isFeatured: boolean;
  discountPercentage: number;
  description: string;
  rating: { value: number; votedCount: number };
  createdAt: string;
  specialOffer: string | null;
  colors: string[];
  soldTimes: number;
  code: string;
  thumbnail: string;
  imageSet: string[];
};

type OptionsConfig = {
  name?: boolean;
  price?: boolean;
  category?: boolean;
  wasPrice?: boolean;
  discountPercentage?: boolean;
  rating?: boolean;
  description?: boolean;
  code?: boolean;
  brand?: boolean;
};

type SliderWithPaginationProps = {
  items?: Product[];
  loading?: boolean;
  slidesPerView?: number;
  options?: OptionsConfig;
};

export const SliderWithPagination = ({
  items = [],
  loading,
  slidesPerView = 1,
  options,
}: SliderWithPaginationProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesPerView,
    slidesToScroll: slidesPerView,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
    arrows: false,
    adaptiveHeight: true,
  };

  const skeletonCount = 3;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {loading ? (
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: skeletonCount }).map((_, idx) => (
            <div key={idx} className="min-w-[300px] flex flex-col gap-2">
              <Skeleton className="bg-gray-300 h-64 w-full rounded wipe" />
              <Skeleton className="bg-gray-300 h-4 w-full rounded wipe" />
            </div>
          ))}
        </div>
      ) : (
        <Slider {...settings}>
          {items.map((product) => (
            <div key={product.id} className="px-2">
              <div className="flex flex-col gap-2">
                <Image
                  src={
                    getSafeImageUrl(product.imageSet[0]) || product.thumbnail
                  }
                  alt={product.name}
                  className="w-full h-64 object-cover rounded"
                  width={600}
                  height={600}
                  priority
                />
                {options?.name && (
                  <p className="text-sm font-medium">{product.name}</p>
                )}
                {options?.brand && (
                  <p className="text-xs text-gray-500">{product.brand}</p>
                )}
                {options?.category && (
                  <p className="text-xs text-gray-500">{product.category}</p>
                )}
                {options?.price && (
                  <p className="text-sm font-bold text-green-600">
                    <CurrencyPrice price={product.price} />
                  </p>
                )}
                {options?.wasPrice && product.wasPrice !== product.price && (
                  <p className="text-xs line-through text-gray-400">
                    <CurrencyPrice price={product.wasPrice} />
                  </p>
                )}
                {options?.discountPercentage && (
                  <p className="text-xs text-red-500">
                    -{product.discountPercentage.toFixed(0)}%
                  </p>
                )}
                {options?.rating && (
                  <p className="text-xs text-yellow-600">
                    {product.rating.value.toFixed(1)} (
                    {product.rating.votedCount} votes)
                  </p>
                )}
                {options?.description && (
                  <p className="text-xs text-gray-600">{product.description}</p>
                )}
                {options?.code && (
                  <p className="text-xs text-gray-400">Code: {product.code}</p>
                )}
              </div>
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};
