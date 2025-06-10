import StarIconFull from '@/components/icons/StarIconFull';
import StarIconEmpty from '@/components/icons/StarIconEmpty';

type StarRatingProps = {
  value: number;
  max?: number;
};

const StarRating = ({ value, max = 5 }: StarRatingProps) => {
  const fullStars = Math.round(value);
  const emptyStars = max - fullStars;

  return (
    <div className="flex text-yellow-500">
      {[...Array(fullStars)].map((_, i) => (
        <StarIconFull key={`full-${i}`} />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <StarIconEmpty key={`empty-${i}`} />
      ))}
    </div>
  );
};

export default StarRating;
