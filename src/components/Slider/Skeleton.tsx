import { SkeletonComponent } from '@/components/ui/Skeleton';

export const Skeleton = ({
  skeletonCount,
  firstSkeletonRef,
}: {
  skeletonCount: number;
  firstSkeletonRef?: React.Ref<HTMLDivElement>;
}) => {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: skeletonCount }).map((_, idx) => (
        <div key={idx} className="w-full flex flex-col gap-2">
          <SkeletonComponent
            ref={idx === 0 ? firstSkeletonRef : undefined}
            className="bg-gray-300 h-64 w-full rounded wipe"
          />
          <SkeletonComponent className="bg-gray-300 h-4 w-full rounded wipe" />
        </div>
      ))}
    </div>
  );
};
