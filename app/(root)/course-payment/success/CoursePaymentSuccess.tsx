'use client';
import Lottie from 'lottie-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function CoursePaymentSuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const razorpay_orderId = searchParams.get('razorpay_order_id');
  const orderId = searchParams.get('order_id');

  const [animationData, setAnimationData] = useState(null);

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
            Course Purchased Successfully!
          </p>
          <button
            onClick={() =>
              router.push(`/purchased-courses/${razorpay_orderId}/${orderId}`)
            }
            className="bg-primary text-white w-fit text-center py-3 px-20 rounded-xl text-sm font-semibold mb-6"
          >
            Access Course
          </button>
        </div>
      </div>
    </div>
  );
}
