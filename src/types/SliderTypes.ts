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

export type SliderWithPaginationProps = {
  items: Product[];
  loading?: boolean;
  slidesPerView?: number;
  variant?:
    | 'imageOnly'
    | 'default'
    | 'defaultWithOldPrice'
    | 'categoryOnly'
    | 'vertical';
  useSlider?: boolean;
};
