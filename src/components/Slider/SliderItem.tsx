'use client';

import React, { useState, useRef, useLayoutEffect } from 'react';
import Slider from 'react-slick';

import '@/styles/slick.scss';
import '@/styles/slick-utils.scss';

import { useParams } from 'next/navigation';
import getComponentByVariant from './variants/SliderVariants';
import { SliderWithPaginationProps } from '@/types/SliderTypes';

import classNames from 'classnames';
import styles from './Slider.module.scss';

export const SliderItem = ({
  items,
  slidesPerView = 1,
  variant,
  useSlider = true,
}: SliderWithPaginationProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  const mainSliderRef = useRef<Slider | null>(null);
  const thumbSliderRef = useRef<Slider | null>(null);

  const params = useParams();
  const idFromRoute = params?.id;
  const currentProduct = items.find((p) => p.id === idFromRoute);

  const isVertical = variant === 'vertical';

  useLayoutEffect(() => {
    if (mainSliderRef.current && thumbSliderRef.current) {
      setNav1(mainSliderRef.current);
      setNav2(thumbSliderRef.current);
    }
  }, []);

  // if (!currentProduct) return null;

  if (!useSlider) {
    return (
      <div
        className={classNames(
          styles[`Slider--${variant}`],
          'grid grid-cols-2 md:grid-cols-4 gap-2',
        )}
      >
        {items.map((product) => (
          <div key={product.id} className="px-2">
            {getComponentByVariant(variant, product, 0)}
          </div>
        ))}
      </div>
    );
  }

  const settings = {
    dots: true,
    infinite: !isVertical,
    speed: 500,
    fade: isVertical,
    slidesToShow: slidesPerView,
    slidesToScroll: slidesPerView,
    arrows: false,
    asNavFor: nav2 ?? undefined,
  };

  const thumbSettings = {
    vertical: true,
    arrows: false,
    dots: false,
    focusOnSelect: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: nav1 ?? undefined,
    beforeChange: (_old: number, newIndex: number) => {
      setCurrentImageIndex(newIndex);
    },
  };

  const slides = isVertical
    ? currentProduct.imageSet.map((_, i) => ({
        key: `image-${i}`,
        product: currentProduct,
        index: i,
      }))
    : items.map((product, i) => ({
        key: product.id || `product-${i}`,
        product,
        index: i,
      }));

  return (
    <div className={classNames(styles[`Slider--${variant}`], 'gap-4')}>
      {isVertical && (
        <div className="w-[100px]">
          <Slider {...thumbSettings} ref={thumbSliderRef}>
            {currentProduct.imageSet.map((img, i) => (
              <div key={currentProduct.id}>
                <img
                  src={img}
                  alt={`Thumb ${i}`}
                  className="w-full rounded cursor-pointer"
                />
              </div>
            ))}
          </Slider>
        </div>
      )}

      <div className="">
        <Slider {...settings} ref={mainSliderRef}>
          {slides.map(({ product }) => (
            <div key={product.id} className="px-2">
              {getComponentByVariant(variant, product, currentImageIndex)}
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};
