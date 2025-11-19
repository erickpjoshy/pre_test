"use client";
import { useTermsAndPolicy } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function DeleteAccountPolicy() {
  const { data, isLoading } = useTermsAndPolicy();

  const delete_policy = data?.delete_account_policy;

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
          Delete Account Policy
        </div>
        <div
          className="text-editor"
          dangerouslySetInnerHTML={{ __html: delete_policy }}
        />
      </div>
      {/* <div className="flex gap-4 sm:gap-8 flex-col my-6">
        <h6 className="text-xl sm:text-3xl font-semibold">
          Delete Account Policy
        </h6>

        <div className="space-y-4">
          <div>
            <p className="text-lg sm:text-xl font-medium">
              1. Account Deletion Request
            </p>
            <p className="text-sm sm:text-base mt-2">
              Users can delete their account through the profile section in the
              Preamble app. Once deleted, all associated data will be
              permanently removed and cannot be recovered.
            </p>
          </div>

          <div>
            <p className="text-lg sm:text-xl font-medium">2. Data Removal</p>
            <ul className="text-sm sm:text-base mt-2 space-y-2 list-disc pl-5">
              <li>
                Upon deletion, all personal information, course progress, and
                purchase history will be erased.
              </li>
              <li>
                Any previously accessed digital content, including purchased
                courses and exam records, will no longer be available.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-lg sm:text-xl font-medium">3. Exceptions</p>
            <ul className="text-sm sm:text-base mt-2 space-y-2 list-disc pl-5">
              <li>
                Transactional data related to payments may be retained for legal
                and accounting purposes.
              </li>
              <li>
                Some anonymized data may be kept for analytical or security
                reasons.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-lg sm:text-xl font-medium">4. Assistance</p>
            <p className="text-sm sm:text-base mt-2">
              If users experience any issues with account deletion, they can
              contact{" "}
              <a href="mailto:info@mypreamble.com" className="text-primary">
                info@mypreamble.com
              </a>{" "}
              for support.
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
}
