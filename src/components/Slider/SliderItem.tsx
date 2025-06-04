'use client';

import Slider from 'react-slick';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import getComponentByVariant from './variants/SliderVariants';

import { SliderWithPaginationProps } from '@/types/SliderTypes';

export const SliderItem = ({
  items,
  slidesPerView = 1,
  variant,
}: SliderWithPaginationProps) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesPerView,
    slidesToScroll: slidesPerView,
    arrows: false,
    adaptiveHeight: true,
  };

  return (
    <Slider {...settings}>
      {items?.map((product) => (
        <div key={product.id} className="px-2">
          <div className="flex flex-col gap-2">
            {getComponentByVariant(variant, product)}
          </div>
        </div>
      ))}
    </Slider>
  );
};
