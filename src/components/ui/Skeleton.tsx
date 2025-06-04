import React from 'react';
import { cn } from '@/lib/utils';

export const SkeletonComponent = ({ className }: { className?: string }) => (
  <div className={cn('skeleton', className)} />
);
