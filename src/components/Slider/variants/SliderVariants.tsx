import SliderImageOnly from './SliderImageOnly';
import SliderCategoryOnly from './SliderCategoryOnly';
import SliderDefault from './SliderDefault';
import SliderDefaultWithOldPrice from './SliderDefaultWithOldPrice';

import { Product } from '@/types/SliderTypes';

type SliderVariant =
  | 'imageOnly'
  | 'default'
  | 'defaultWithOldPrice'
  | 'categoryOnly';

const getComponentByVariant = (variant: SliderVariant, product: Product) => {
  switch (variant) {
    case 'imageOnly':
      return <SliderImageOnly product={product} />;
    case 'categoryOnly':
      return <SliderCategoryOnly product={product} />;
    case 'default':
      return <SliderDefault product={product} />;
    case 'defaultWithOldPrice':
      return <SliderDefaultWithOldPrice product={product} />;
    default:
      return <SliderImageOnly product={product} />;
  }
};

export default getComponentByVariant;
