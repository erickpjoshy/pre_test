'use client';
import { LottieFailure } from '@/public/assets/SvgIcons';
import { useRouter } from 'next/navigation';

export default function TestSeriesCoursePaymentFailed() {
  const router = useRouter();

  return (
    <div className="container mx-auto ">
      <div className="flex flex-col items-center justify-center h-[60dvh]">
        <LottieFailure />
        <div className="text-center flex flex-col items-center justify-center gap-6">
          <p className="text-xl font-semibold">Payment Failed</p>
          <p className="text-sm text-[#595959] font-normal mt-2 text-center">
            Your test series purchase could not be completed. Please check your
            details and try again
          </p>
        </div>
        <button
          onClick={() => router.back()}
          className="bg-primary text-white w-fit text-center py-3 px-20 rounded-xl text-sm font-semibold mb-6  mt-6"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
