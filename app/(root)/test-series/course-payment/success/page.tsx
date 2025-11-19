'use client';
import Lottie from 'lottie-react';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Create a separate component that uses useSearchParams
function PaymentSuccessContent() {
  const router = useRouter();
  const [animationData, setAnimationData] = useState(null);
  const searchParams = useSearchParams();
  const razorpay_orderId = searchParams.get('razorpay_order_id');
  const orderId = searchParams.get('order_id');

  useEffect(() => {
    fetch('/assets/course/lottie_success.json')
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error('Error loading animation:', err));
  }, []);

  return (
    <div className="container mx-auto ">
      <div className="flex flex-col items-center justify-center h-[60dvh]">
        {animationData ? (
          <Lottie
            animationData={animationData}
            loop={false}
            className="w-40 h-40"
          />
        ) : (
          <p className="w-40 h-40"></p>
        )}
        <div className="text-center flex flex-col items-center justify-center gap-6">
          <p className="text-xl font-semibold">
            Test Series Purchased Successfully!
          </p>
          <button
            onClick={() =>
              router.push(
                `/purchased-test-series?razorpay_orderId=${razorpay_orderId}&orderId=${orderId}`
              )
            }
            className="bg-primary text-white w-fit text-center py-3 px-20 rounded-xl text-sm font-semibold mb-6"
          >
            Access Test Series
          </button>
        </div>
      </div>
    </div>
  );
}

// Main component with Suspense boundary
export default function TestSeriesCoursePaymentSuccess() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center">Loading...</div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
