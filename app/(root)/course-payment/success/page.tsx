import { Suspense } from 'react';
import CoursePaymentSuccess from './CoursePaymentSuccess';

export default function page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CoursePaymentSuccess />
    </Suspense>
  );
}
