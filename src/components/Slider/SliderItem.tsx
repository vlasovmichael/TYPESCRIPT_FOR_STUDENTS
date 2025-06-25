'use client';

import React, { useState, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Slider from 'react-slick';
import { SliderWithPaginationProps } from '@/types/SliderTypes';
import getComponentByVariant from './variants/SliderVariants';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import { Product } from '@/types/SliderTypes';
import { getResponsiveSettings } from './getResponsiveSettings';
import classNames from 'classnames';
import '@/styles/slick.scss';
import '@/styles/slick-utils.scss';
import styles from './Slider.module.scss';

export const SliderItem = ({
  items,
  slidesPerView = 1,
  variant,
  useSlider,
}: SliderWithPaginationProps) => {
  const actualVariant: SLIDER_VARIANT_ENUM =
    variant ?? SLIDER_VARIANT_ENUM.DEFAULT;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  const mainSliderRef = useRef<Slider | null>(null);
  const thumbSliderRef = useRef<Slider | null>(null);

  const params = useParams();
  const idFromRoute = params?.id;
  const currentProduct = items.find((p) => p.id === idFromRoute);

  const isVertical = actualVariant === SLIDER_VARIANT_ENUM.VERTICAL;
  const isAutoplay = actualVariant === SLIDER_VARIANT_ENUM.IMAGE_ONLY;
  const AUTO_PLAY_SPEED = 5000;

  useLayoutEffect(() => {
    if (mainSliderRef.current && thumbSliderRef.current) {
      setNav1(mainSliderRef.current);
      setNav2(thumbSliderRef.current);
    }
  }, []);

  if (!useSlider) {
    return (
      <div
        className={classNames(
          styles[`Slider--${actualVariant}`],
          styles['slider-destroyed'],
        )}
      >
        {items.map((product, idx) => (
          <div key={product.id || `product-${idx}`}>
            {getComponentByVariant(actualVariant, product, 0)}
          </div>
        ))}
      </div>
    );
  }

  if (isVertical) {
    if (!currentProduct) {
      return null;
    }
    if (
      !Array.isArray(currentProduct.imageSet) ||
      currentProduct.imageSet.length === 0
    ) {
      return null;
    }
  }

  const settings = {
    dots: !isVertical,
    infinite: isVertical || isAutoplay,
    speed: 500,
    autoplay: isAutoplay,
    autoplaySpeed: AUTO_PLAY_SPEED,
    fade: isVertical,
    slidesToShow: slidesPerView,
    slidesToScroll: slidesPerView,
    arrows: false,
    asNavFor: nav2 ?? undefined,
    responsive: getResponsiveSettings(slidesPerView),
  };

  const thumbSettings = {
    vertical: true,
    arrows: false,
    dots: false,
    focusOnSelect: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: slidesPerView,
    asNavFor: nav1 ?? undefined,
    beforeChange: (_old: number, newIndex: number) => {
      setCurrentImageIndex(newIndex);
    },
  };

  let slides: Array<{ key: string; product: Product; index: number }> = [];

  if (isVertical && currentProduct) {
    slides = currentProduct.imageSet.map((_, i) => ({
      key: `image-${i}`,
      product: currentProduct,
      index: i,
    }));
  } else {
    slides = items.map((product, i) => ({
      key: product.id || `product-${i}`,
      product,
      index: i,
    }));
  }

  return (
    <div className={classNames(styles[`Slider--${actualVariant}`])}>
      {isVertical && currentProduct && (
        <div className={styles.SliderThumbs}>
          <Slider {...thumbSettings} ref={thumbSliderRef}>
            {currentProduct.imageSet.map((imgUrl, i) => (
              <div key={`thumb-${currentProduct.id}-${i}`}>
                <Image
                  src={imgUrl}
                  alt={`Thumb ${i}`}
                  className="w-full rounded cursor-pointer"
                  width={192}
                  height={136}
                  priority
                />
              </div>
            ))}
          </Slider>
        </div>
      )}

      <Slider {...settings} ref={mainSliderRef}>
        {slides.map(({ product, index }) => (
          <div key={product.id + '-' + index}>
            {getComponentByVariant(actualVariant, product, currentImageIndex)}
          </div>
        ))}
      </Slider>
    </div>
  );
};
