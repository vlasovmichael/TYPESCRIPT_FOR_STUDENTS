import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';

const SliderImageOnly = ({ product }: { product: Product }) => {
  return (
    <Image
      src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
      alt={product.name}
      className="w-full h-64 object-cover rounded"
      width={600}
      height={600}
      priority
    />
  );
};

export default SliderImageOnly;
