import { Skeleton } from './Skeleton';
import { SliderItem } from './SliderItem';

import { SliderWithPaginationProps } from '@/types/SliderTypes';

export const SliderWithPagination = ({
  items = [],
  loading,
  slidesPerView = 1,
  variant,
  useSlider = true,
}: SliderWithPaginationProps) => {
  return (
    <>
      {loading ? (
        <Skeleton skeletonCount={slidesPerView} />
      ) : (
        <SliderItem
          items={items}
          loading={loading}
          slidesPerView={slidesPerView}
          variant={variant}
          useSlider={useSlider}
        />
      )}
    </>
  );
};
