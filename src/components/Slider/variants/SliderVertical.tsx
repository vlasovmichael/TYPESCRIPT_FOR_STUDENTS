import Image from 'next/image';
import { getSafeImageUrl } from '@/lib/utils';
import { Product } from '@/types/SliderTypes';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

const SliderVertical = ({
  product,
  activeIndex = 0,
}: {
  product: Product;
  activeIndex?: number;
}) => {
  return (
    <PhotoProvider>
      <PhotoView src={getSafeImageUrl(product.imageSet[activeIndex])}>
        <Image
          src={getSafeImageUrl(product.imageSet[activeIndex])}
          alt={product.name}
          width={600}
          height={600}
          priority
        />
      </PhotoView>
    </PhotoProvider>
  );
};

export default SliderVertical;
