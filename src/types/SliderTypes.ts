export type Product = {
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
  activeIndex: number;
};

export enum SLIDER_VARIANT_ENUM {
  DEFAULT_WITH_OLD_PRICE = 'defaultWithOldPrice',
  DEFAULT_LATEST = 'defaultLatest',
  CATEGORY_ONLY = 'categoryOnly',
  IMAGE_ONLY = 'imageOnly',
  VERTICAL = 'vertical',
  DEFAULT = 'default',
}

export type SliderWithPaginationProps = {
  items: Product[];
  loading?: boolean;
  slidesPerView?: number;
  variant?: SLIDER_VARIANT_ENUM;
  useSlider?: boolean;
};
