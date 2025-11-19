import React from 'react';
import TestSeriesDetails from './TestSeriesDetails';
interface PageProps {
  params: Promise<{
    testSeriesMainCategorySlug: string;
    testSeriesSlug: string;
  }>;
}
const TestSeriesDetailsContainer = async ({ params }: PageProps) => {
  const { testSeriesMainCategorySlug, testSeriesSlug } = await params;
  return (
    <div>
      <TestSeriesDetails
        testSeriesMainCategorySlug={testSeriesMainCategorySlug}
        testSeriesSlug={testSeriesSlug}
      />
    </div>
  );
};

export default TestSeriesDetailsContainer;
