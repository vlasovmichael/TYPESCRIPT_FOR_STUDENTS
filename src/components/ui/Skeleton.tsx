import React from 'react';
import { cn } from '@/lib/utils';

export const SkeletonComponent = React.forwardRef<
  HTMLDivElement,
  { className?: string }
>(({ className }, ref) => (
  <div ref={ref} className={cn('skeleton', className)} />
));

SkeletonComponent.displayName = 'SkeletonComponent';
