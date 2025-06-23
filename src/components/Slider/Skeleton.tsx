import { SkeletonComponent } from '@/components/ui/Skeleton';

export const Skeleton = ({ skeletonCount }: { skeletonCount: number }) => {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: skeletonCount }).map((_, idx) => (
        <div key={idx} className="min-w-[300px] flex flex-col gap-2">
          <SkeletonComponent className="bg-gray-300 h-64 w-full rounded wipe" />
          <SkeletonComponent className="bg-gray-300 h-4 w-full rounded wipe" />
        </div>
      ))}
    </div>
  );
};
