import PurchasedCourses from '@/app/(root)/course/coursePurchased/PurchasedCourses';
import React from 'react';
interface PageProps {
  params: Promise<{
    razorpay_orderId: string;
    orderid: string;
  }>;
}
export default async function PurchasedCoursesContainer({ params }: PageProps) {
  const { razorpay_orderId } = await params;
  const { orderid } = await params;
  return (
    <div>
      <PurchasedCourses  razorpay_orderId={razorpay_orderId} orderid={orderid} />
    </div>
  );
}
