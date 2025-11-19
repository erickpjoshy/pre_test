'use client';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';
import { PiTruckLight } from 'react-icons/pi';
import { useRouter } from 'next/navigation';

export default function CheckOutPaymentSuccess() {
  const router = useRouter();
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
        <div className="text-center flex flex-col items-center justify-center gap-4">
          <div
            className="border-[1px] border-[#00b5ad33] bg-[#EFFEFC] text-[#05807B] text-[10px] sm:text-sm rounded-xl px-4 py-2 flex gap-2 items-center"
            style={{
              boxShadow:
                '0px 53px 15px 0px rgba(0, 181, 173, 0.00), 0px 34px 14px 0px rgba(0, 181, 173, 0.01), 0px 19px 11px 0px rgba(0, 181, 173, 0.05), 0px 8px 8px 0px rgba(0, 181, 173, 0.09), 0px 2px 5px 0px rgba(0, 181, 173, 0.10)',
            }}
          >
            <PiTruckLight className="text-base sm:text-xl" />
            Estimated Delivery With In 2-3 Working Days
          </div>
          <p className="text-xl font-semibold">Purchased Successfully!</p>
          <p className="text-base text-[#595959] ">
            Thank you for your purchase! Your book order has been successfully
            completed.
          </p>
          <button
            onClick={() => router.push('/profile/myorders')}
            className="bg-primary text-white w-fit text-center py-3 px-20 rounded-xl text-sm font-semibold mb-6"
          >
            Track Your Order
          </button>
        </div>
      </div>
    </div>
  );
}
