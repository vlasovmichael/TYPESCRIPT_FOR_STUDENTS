import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';
import { useHasLayout } from '@/hooks/useHasLayout';
import { Skeleton } from '../Skeleton';

const SliderImageOnly = ({ product }: { product: Product }) => {
  const { ref, hasLayout } = useHasLayout();

  if (!hasLayout) {
    return <Skeleton skeletonCount={1} firstSkeletonRef={ref} />;
  }

  return (
    <div ref={ref}>
      <Image
        src={getSafeImageUrl(product.imageSet[0])}
        alt={product.name}
        className="w-full h-94 object-cover rounded"
        width={600}
        height={600}
        priority
      />
    </div>
  );
};

export default SliderImageOnly;
