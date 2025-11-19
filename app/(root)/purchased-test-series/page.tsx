import React, { Suspense } from 'react';
import PurchasedTestSeriesCourses from '../test-series/testSeriesCoursePurchased/PurchasedTestSeriesCourses';

export default function PurchasedTestSeriesCoursesContainer() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PurchasedTestSeriesCourses />
    </Suspense>
  );
}
