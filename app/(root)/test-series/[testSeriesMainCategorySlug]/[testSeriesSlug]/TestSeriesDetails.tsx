'use client';
import BreadCrumb from '@/components/shared/BreadCrumb';

import '@/styles/textEditor.css';
import { useTestSeriesDetails } from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';
import TestSeriesDetailsBanner from './TestSeriesDetailsBanner';
import TestSeriesDetailsLayout from './TestSeriesDetailsLayout';

export interface Package {
  package_name: string;
  mode: string;
  total_exams: number;
  start_date: string;
  sale_price: number;
  schedule: string;
  slug: string;
  purchased: boolean;
  purchase_id: string;
  free_exam_series: boolean;
  order_id: string;
}

export interface TestSeriesData {
  id: number;
  name: string;
  image: string | null;
  slug: string;
  examseries_web_description: string;
  examseries_web_banner: string;
  examseries_web_texteditor: string;
  updated_at: string;
  online: Package[];
  offline: Package[];
}

export default function TestSeriesDetails({
  testSeriesMainCategorySlug,
  testSeriesSlug,
}: {
  testSeriesMainCategorySlug: string;
  testSeriesSlug: string;
}) {
  const { data, isLoading, error } = useTestSeriesDetails(testSeriesSlug || '');

  if (isLoading)
    return (
      <div>
        <div className="relative">
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/exams/details/details-bg.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto relative z-10 py-4 mb-12 md:mb-16">
            <div className="w-full">
              <BreadCrumb
                path={[
                  { name: 'Home', path: '/' },
                  { name: 'Test Series', path: '/test-series' },
                  { name: 'Loading...', path: '#' },
                ]}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-10 pb-20">
              <div className="md:col-span-2 flex flex-col items-start gap-2">
                <Skeleton className="w-24 h-24 rounded-2xl" />
                <Skeleton className="h-8 w-48 mt-4" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-4 w-full max-w-4xl mt-1" />
                <Skeleton className="h-4 w-3/4 max-w-4xl mt-1" />
              </div>
              <div className="md:col-span-1 flex justify-end">
                <Skeleton className="w-72 h-72 rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto mb-20">
          <div>
            <div className="space-y-4">
              <Skeleton className="h-10 w-48" />
              <Skeleton className="h-6 w-64" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="space-y-2">
                    <Skeleton className="h-40 w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  // if (error) return <div>Error: {(error as Error).message}</div>;
  if (!data) return <div>No data available</div>;

  // Type assertion to match our expected data structure
  const testSeriesData = data as unknown as TestSeriesData;

  return (
    <div>
      <div className="relative">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/exams/details/details-bg.webp"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10 py-4 mb-12 md:mb-16">
          <div className="w-full">
            <BreadCrumb
              path={[
                { name: 'Home', path: '/' },
                { name: 'Test Series', path: '/test-series' },
                {
                  name: `${testSeriesData.name}`,
                  path: `/test-series/${testSeriesData.slug}`,
                },
              ]}
            />
          </div>
          <TestSeriesDetailsBanner
            name={testSeriesData.name}
            description={testSeriesData.examseries_web_description}
            bannerImage={testSeriesData.examseries_web_banner}
            image={testSeriesData.image || ''}
            updatedAt={testSeriesData.updated_at}
          />
        </div>
      </div>
      <div
        className="text-editor container mx-auto text-editor mb-12 md:mb-14 text-editor"
        dangerouslySetInnerHTML={{
          __html: testSeriesData.examseries_web_texteditor,
        }}
      />
      <div className="container mx-auto mb-20">
        <TestSeriesDetailsLayout
          onlinePackages={testSeriesData.online || []}
          offlinePackages={testSeriesData.offline || []}
        />
      </div>
    </div>
  );
}
