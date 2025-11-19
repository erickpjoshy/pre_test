// BlogLayoutSkeleton.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function BlogLayoutSkeleton() {
  // Number of blog cards to show in skeleton (e.g., 6)
  const blogCardCount = 6;

  return (
    <div className="container mx-auto pb-20">
      {/* Mobile Filter Button Skeleton */}
      <div className="md:hidden flex justify-start mb-4">
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>

      <div className="flex flex-col md:grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Blog Cards Skeleton */}
        <div className="md:col-span-3 flex flex-col gap-6">
          {Array.from({ length: blogCardCount }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-4">
              <Skeleton className="w-full h-[14rem] md:h-[24rem] rounded-2xl" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <Skeleton className="h-10 w-40 rounded-full" />
            </div>
          ))}
        </div>

        {/* Filter Bar Skeleton (Desktop & Mobile placeholder) */}
        <div className="hidden md:block md:col-span-1 space-y-6">
          {/* Search */}
          <div className="space-y-2">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <Skeleton className="h-6 w-32" />
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-5 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div className="space-y-2">
            <Skeleton className="h-6 w-32" />
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-5 w-full" />
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Skeleton className="h-6 w-20" />
            <div className="flex flex-wrap gap-2">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-6 w-16 rounded-md" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}