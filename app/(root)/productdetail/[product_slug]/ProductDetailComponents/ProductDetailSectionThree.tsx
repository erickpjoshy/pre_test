"use client";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
// import 'swiper/css/pagination';
// import 'swiper/css/navigation';
import { FreeMode, Pagination, Mousewheel } from "swiper/modules";
import { Product } from "@/types/interfaces";
import ProductSliderCard from "@/app/(root)/(home)/productSlider/ProductSliderCard";
interface PrdouctData {
  related_products: Product[];
}
interface ProductDetailSectionThreeInterFace {
  prdDetailData: PrdouctData;
}
export default function ProductDetailSectionThree({
  prdDetailData,
}: ProductDetailSectionThreeInterFace) {
  return (
    <div className="mt-6">
      <p className="text-2xl">Related Books</p>
      <div className="flex flex-col items-center">
        <div className="w-full relative">
          <Swiper
            slidesPerView={1.5}
            spaceBetween={30}
            freeMode={true}
            pagination={{
              clickable: true,
            }}
            mousewheel={{
              forceToAxis: true, // Scrolls only in the horizontal direction
              sensitivity: 1, // Adjust the sensitivity of scrolling
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.3,
                spaceBetween: 10,
              },
              480: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            modules={[FreeMode, Pagination, Mousewheel]}
            className="relative"
          >
            {prdDetailData?.related_products?.map((item) => (
              <SwiperSlide key={item.id}>
                <ProductSliderCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
