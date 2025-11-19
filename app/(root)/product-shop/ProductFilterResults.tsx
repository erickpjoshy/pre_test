"use client";
import { useRef, useEffect } from "react";
import { IoChevronBackSharp, IoChevronForwardSharp } from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import ProductFilterCard from "./ProductFilterCard";
import { Product } from "@/types/interfaces";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductFilterResultsProps {
  categories: MainCategory[];
  handleCategoryClick: (name: string, id: number | null) => void;
  activeCourse: string;
  products: Product[];
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

// Define the MainCategory interface
interface MainCategory {
  id: number;
  name: string;
}

export default function ProductFilterResults({
  categories,
  handleCategoryClick,
  activeCourse,
  products,
  isLoading,
  hasMore,
  onLoadMore,
}: ProductFilterResultsProps) {
  const swiperRef = useRef(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Set up intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, isLoading, onLoadMore]);

  // Skeleton loading for categories
  const renderCategorySkeletons = () => (
    <div className="flex justify-center relative px-8 w-full mt-2">
      <button className="course-prev absolute left-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
        <IoChevronBackSharp className="text-[#C4CDD5]" />
      </button>
      <div className="flex space-x-8">
        {[...Array(5)].map((_, index) => (
          <Skeleton key={index} className="h-8 w-24 rounded-none" />
        ))}
      </div>
      <button className="course-next absolute right-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
        <IoChevronForwardSharp className="text-[#C4CDD5]" />
      </button>
    </div>
  );

  // Skeleton loading for products
  const renderProductSkeletons = () => (
    <div className="w-full relative grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6 mt-4 sm:mt-10 mb-10">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="flex flex-col space-y-3">
          <Skeleton className="h-[180px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {isLoading && categories.length === 0 ? (
        renderCategorySkeletons()
      ) : (
        <div className="flex justify-center relative px-8 w-full mt-2">
          <button className="course-prev absolute left-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
            <IoChevronBackSharp className="text-[#C4CDD5]" />
          </button>
          <Swiper
            ref={swiperRef}
            modules={[FreeMode, Mousewheel, Navigation]}
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
            }}
            navigation={{
              nextEl: ".course-next",
              prevEl: ".course-prev",
            }}
            slidesPerView="auto"
            spaceBetween={0}
          >
            <SwiperSlide
              key="all-courses"
              style={{ width: "auto", height: "0px" }}
            >
              <button
                onClick={() => handleCategoryClick("All Courses", null)}
                className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                  activeCourse === "All Courses"
                    ? "border-b-primary text-primary hover:text-primary/80"
                    : "text-black border-b-[#00b5ad1a] hover:text-[#595959]"
                }`}
                aria-label="Select All Courses"
              >
                All Courses
              </button>
            </SwiperSlide>
            {categories?.map((course: any, index: number) => (
              <SwiperSlide key={index} style={{ width: "auto", height: "0px" }}>
                <button
                  onClick={() => handleCategoryClick(course?.slug, course?.id)}
                  className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                    activeCourse === course?.slug
                      ? "border-b-primary text-primary hover:text-primary/80"
                      : "text-black border-b-[#00b5ad1a] hover:text-[#595959]"
                  }`}
                  aria-label={`Select ${course?.name}`}
                >
                  {course?.name}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="course-next absolute right-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
            <IoChevronForwardSharp className="text-[#C4CDD5]" />
          </button>
        </div>
      )}

      {isLoading && products.length === 0 ? (
        renderProductSkeletons()
      ) : (
        <div className="w-full relative grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6 mt-4 sm:mt-10 mb-10">
          {products?.map((item, index) => (
            <ProductFilterCard item={item} key={index} />
          ))}
        </div>
      )}

      {/* Loading indicator and intersection observer target */}
      <div ref={loadMoreRef} className="w-full py-4 text-center">
        {isLoading && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="flex flex-col space-y-3">
                <Skeleton className="h-[180px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}
        {!isLoading && hasMore && <div className="h-10"></div>}
        {!isLoading && products.length === 0 && (
          <div className="text-gray-500">No products found</div>
        )}
      </div>
    </div>
  );
}
