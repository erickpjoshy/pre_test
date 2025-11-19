import React from 'react';
import TestSeriesCourseDetailPage from '../../TestSeriesCourseDetails/TestSeriesCourseDetailPage';

interface PageProps {
  params: Promise<{
    testSeriesSlug: string;
  }>;
}

export default async function page({ params }: PageProps) {
  const { testSeriesSlug } = await params;
  return (
    <div>
      <TestSeriesCourseDetailPage testSeriesSlug={testSeriesSlug} />
    </div>
  );
}
