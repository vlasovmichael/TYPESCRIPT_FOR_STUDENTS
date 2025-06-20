import SliderImageOnly from './SliderImageOnly';
import SliderCategoryOnly from './SliderCategoryOnly';
import SliderDefault from './SliderDefault';
import SliderDefaultWithOldPrice from './SliderDefaultWithOldPrice';
import SliderVertical from './SliderVertical';
import { Product } from '@/types/SliderTypes';
import { SLIDER_VARIANT_ENUM } from '@/types/SliderTypes';
import SliderDefaultLatest from './SliderDefaultLatest';

const getComponentByVariant = (
  variant: SLIDER_VARIANT_ENUM,
  product: Product,
  activeIndex: number = 0,
) => {
  switch (variant) {
    case SLIDER_VARIANT_ENUM.IMAGE_ONLY:
      return <SliderImageOnly product={product} activeIndex={activeIndex} />;
    case SLIDER_VARIANT_ENUM.CATEGORY_ONLY:
      return <SliderCategoryOnly product={product} activeIndex={activeIndex} />;
    case SLIDER_VARIANT_ENUM.DEFAULT:
      return <SliderDefault product={product} activeIndex={activeIndex} />;
    case SLIDER_VARIANT_ENUM.DEFAULT_WITH_OLD_PRICE:
      return (
        <SliderDefaultWithOldPrice
          product={product}
          activeIndex={activeIndex}
        />
      );
    case SLIDER_VARIANT_ENUM.VERTICAL:
      return <SliderVertical product={product} activeIndex={activeIndex} />;
    case SLIDER_VARIANT_ENUM.DEFAULT_LATEST:
      return (
        <SliderDefaultLatest product={product} activeIndex={activeIndex} />
      );
    default:
      return <SliderImageOnly product={product} activeIndex={activeIndex} />;
  }
};

export default getComponentByVariant;
