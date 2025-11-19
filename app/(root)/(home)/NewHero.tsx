'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { useRouter } from 'next/navigation';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { useGetBanners } from '@/services/api';

// Skeleton Loading Component
const BannerSkeleton = () => {
  return (
    <div className="relative px-4">
      <div className="w-full h-36 md:h-106 rounded-2xl bg-primary/20 animate-pulse">
        {/* <div className="w-full h-full flex items-center justify-center">
          <div className="text-gray-400">Loading...</div>
        </div> */}
      </div>
    </div>
  );
};

export default function NewHero() {
  const { data: bannerList, isLoading, isError } = useGetBanners();
  const router = useRouter();
  console.log(bannerList);

  const handleBannerClick = (banner: any) => {
    switch (banner.content_type) {
      case 'link':
        if (banner.link) {
          // For external links, open in new tab
          window.open(banner.link, '_blank');
        }
        break;

      case 'course':
        if (banner.course) {
          // Navigate to course detail page
          router.push(`/course-details/${banner.course_slug}`);
        }
        break;

      case 'exam_series':
        if (banner.exam_series) {
          // Navigate to exam series detail page
          router.push(`/test-series/details/${banner.exam_series_slug}/`);
        }
        break;

      default:
        console.warn('Unknown content type:', banner.content_type);
    }
  };

  // Show skeleton while loading
  if (isLoading) {
    return <BannerSkeleton />;
  }

  // Show error state or empty state
  if (isError || !bannerList || bannerList.length === 0) {
    return (
      <div className="relative px-4">
        <div className="w-full h-36 md:h-106 rounded-2xl bg-gray-100 flex items-center justify-center">
          <div className="text-gray-500 text-center">
            <p>No banners available</p>
            <p className="text-sm">Check back later</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative px-4">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-36 md:h-106 rounded-2xl"
      >
        {bannerList.map((banner: any) => (
          <SwiperSlide key={banner.id}>
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat cursor-pointer hidden sm:block"
              style={{ backgroundImage: `url(${banner.image})` }}
              onClick={() => handleBannerClick(banner)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleBannerClick(banner);
                }
              }}
            />
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat cursor-pointer block sm:hidden"
              style={{ backgroundImage: `url(${banner.mobile_image})` }}
              onClick={() => handleBannerClick(banner)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleBannerClick(banner);
                }
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom pagination container styling */}
      <style jsx global>{`
        .swiper-pagination {
          bottom: 2px !important;
        }
        .swiper-pagination-bullet-active {
          opacity: 1 !important;
          background: #ffffff !important;
        }
      `}</style>
    </div>
  );
}
