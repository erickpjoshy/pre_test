'use client';
import { useTermsAndPolicy } from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';

export default function RefundPolicy() {
  const { data, isLoading } = useTermsAndPolicy();

  const privacy_policy = data?.refund_policy;

  if (isLoading) {
    return (
      <div className="container mx-auto">
        <div className="p-4 md:p-8 rounded-xl shadow-[0px_0px_18px_-3px_rgba(0,_0,_0,_0.1)] my-10">
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />

            {/* Section 1 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <div className="space-y-2 pl-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>

            {/* Section 2 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <div className="space-y-2 pl-4">
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>

            {/* Section 3 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>

            {/* Section 4 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>

            {/* Section 5 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <div className="space-y-2 pl-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>

            {/* Section 6 */}
            <div className="pt-4 space-y-3">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="p-4 md:p-8 rounded-xl shadow-[0px_0px_18px_-3px_rgba(0,_0,_0,_0.1)] my-10 text-editor text-editor-ul-out">
        <div className="text-xl sm:text-2xl font-semibold text-center mb-6">
          Refund Policy
        </div>
        <div
          className="text-editor"
          dangerouslySetInnerHTML={{ __html: privacy_policy }}
        />
      </div>
      {/* <div className="flex gap-4 sm:gap-8 flex-col my-6">
        <h6 className="text-xl sm:text-3xl font-semibold">Refund Policy</h6>

        <p className="text-sm sm:text-base">
          Refunds are not available for any purchases made on Preamble.{" "}
        </p>
        <p className="text-sm sm:text-base">
          For further assistance, contact our support team at{" "}
          <a href="mailto:info@mypreamble.com" className="text-primary">
            info@mypreamble.com
          </a>
        </p>
      </div> */}
    </div>
  );
}
