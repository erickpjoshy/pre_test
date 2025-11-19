"use client";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// Import required modules
import { Autoplay } from "swiper/modules";
import { useGetSubBanners } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function SubBanner() {
  const { data, isLoading } = useGetSubBanners();

  if (isLoading) {
    return (
      <div className="subbanner container mx-auto pt-12 sm:pt-24">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]} // ✅ Make sure Autoplay is included here
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
          className="mySwiper"
        >
          {[...Array(2)].map((_, index) => (
            <SwiperSlide key={index}>
              <Skeleton className="w-full h-72 rounded-xl" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }

  return (
    <div className="subbanner container mx-auto mt-12 sm:pt-24">
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]} // ✅ Keep this
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
        }}
        className="mySwiper"
      >
        {data?.map((banner: any, index: number) => (
          <SwiperSlide key={index}>
            <a
              className="w-full h-full overflow-hidden rounded-xl"
              href={banner?.url}
              target="_blank"
            >
              <img
                src={banner?.image}
                className="object-contain w-full h-full"
                alt={`Banner ${index + 1}`}
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
