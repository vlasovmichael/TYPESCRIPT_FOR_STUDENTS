import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';

import { Product } from '@/types/SliderTypes';

const SliderCategoryOnly = ({ product }: { product: Product }) => {
  return (
    <div className="gap-4">
      <Image
        src={getSafeImageUrl(product.imageSet[0]) || product.thumbnail}
        alt={product.name}
        className="w-full h-64 object-cover rounded"
        width={600}
        height={600}
        priority
      />
      <p className="text-xs text-gray-500">{product.category}</p>
    </div>
  );
};

export default SliderCategoryOnly;
