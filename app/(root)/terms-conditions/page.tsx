'use client';
import { useTermsAndPolicy } from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';

export default function TermsAndConditions() {
  const { data, isLoading } = useTermsAndPolicy();

  const terms_and_conditions = data?.terms_and_conditions;

  if (isLoading) {
    return (
      <div className="container mx-auto">
        <div className="p-4 md:p-8 rounded-xl shadow-[0px_0px_18px_-3px_rgba(0,_0,_0,_0.1)] my-10">
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <div className="pt-4 space-y-4">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="pt-4 space-y-4">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="pt-4 space-y-4">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="p-4 md:p-8 rounded-xl shadow-[0px_0px_18px_-3px_rgba(0,_0,_0,_0.1)] my-10 text-editor text-editor-ul-out ul">
        <div className="text-xl sm:text-2xl font-semibold text-center mb-6">
          Terms and Conditions
        </div>
        <div
          className="text-editor"
          dangerouslySetInnerHTML={{ __html: terms_and_conditions }}
        />
      </div>
    </div>
  );
}
