import SliderImageOnly from './SliderImageOnly';
import SliderCategoryOnly from './SliderCategoryOnly';
import SliderDefault from './SliderDefault';
import SliderDefaultWithOldPrice from './SliderDefaultWithOldPrice';
import SliderVertical from './SliderVertical';

import { Product } from '@/types/SliderTypes';

type SliderVariant =
  | 'imageOnly'
  | 'default'
  | 'defaultWithOldPrice'
  | 'categoryOnly'
  | 'vertical';

const getComponentByVariant = (
  variant: SliderVariant,
  product: Product,
  activeIndex: number = 0,
) => {
  switch (variant) {
    case 'imageOnly':
      return <SliderImageOnly product={product} activeIndex={activeIndex} />;
    case 'categoryOnly':
      return <SliderCategoryOnly product={product} activeIndex={activeIndex} />;
    case 'default':
      return <SliderDefault product={product} activeIndex={activeIndex} />;
    case 'defaultWithOldPrice':
      return (
        <SliderDefaultWithOldPrice
          product={product}
          activeIndex={activeIndex}
        />
      );
    case 'vertical':
      return <SliderVertical product={product} activeIndex={activeIndex} />;
    default:
      return <SliderImageOnly product={product} activeIndex={activeIndex} />;
  }
};

export default getComponentByVariant;
