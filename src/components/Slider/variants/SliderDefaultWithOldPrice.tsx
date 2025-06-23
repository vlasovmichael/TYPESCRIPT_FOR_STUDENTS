import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { CurrencyPrice } from '@/components/CurrencyPrice';

import { Product } from '@/types/SliderTypes';

const SliderDefaultWithOldPrice = ({ product }: { product: Product }) => {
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
      <p className="text-xs text-gray-400">Code: {product.code}</p>
      <p className="text-sm font-bold text-green-600">
        <CurrencyPrice price={product.price} />
      </p>
      <p className="text-xs line-through text-gray-400">
        <CurrencyPrice price={product.wasPrice} />
      </p>
    </div>
  );
};

export default SliderDefaultWithOldPrice;
