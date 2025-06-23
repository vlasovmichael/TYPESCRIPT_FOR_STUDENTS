import { Skeleton } from './Skeleton';
import { SliderItem } from './SliderItem';

import { SliderWithPaginationProps } from '@/types/SliderTypes';

export const SliderWithPagination = ({
  items = [],
  loading,
  slidesPerView = 1,
  variant,
}: SliderWithPaginationProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {loading ? (
        <Skeleton skeletonCount={slidesPerView} />
      ) : (
        <SliderItem
          items={items}
          loading={loading}
          slidesPerView={slidesPerView}
          variant={variant}
        />
      )}
    </div>
  );
};
