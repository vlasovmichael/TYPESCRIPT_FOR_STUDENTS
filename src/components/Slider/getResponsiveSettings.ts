export const getResponsiveSettings = (defaultSlides: number) => [
  {
    breakpoint: 1200,
    settings: {
      slidesToShow: Math.min(3, defaultSlides),
      slidesToScroll: Math.min(3, defaultSlides),
      infinite: true,
      dots: true,
    },
  },
  {
    breakpoint: 900,
    settings: {
      slidesToShow: Math.min(2, defaultSlides),
      slidesToScroll: Math.min(2, defaultSlides),
      initialSlide: 0,
    },
  },
  {
    breakpoint: 600,
    settings: {
      slidesToShow: 1,
      slidesToScroll: 1,
    },
  },
];
