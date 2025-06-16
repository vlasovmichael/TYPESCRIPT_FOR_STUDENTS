import { Skeleton } from './Skeleton';
import { SliderItem } from './SliderItem';
import { SliderWithPaginationProps } from '@/types/SliderTypes';
// import { useHasMounted } from '@/hooks/useHasMounted';

export const SliderWithPagination = ({
  items = [],
  loading,
  slidesPerView = 1,
  variant,
  useSlider = true,
}: SliderWithPaginationProps) => {
  // const hasMounted = useHasMounted();

  // if (!hasMounted) {
  //   return null;
  // }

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
