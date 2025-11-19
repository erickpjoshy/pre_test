"use client";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode, Navigation, Mousewheel } from "swiper/modules";
import { IoArrowForward, IoArrowBackOutline } from "react-icons/io5";
import CourseSliderCard from "@/components/shared/CourseSliderCard";
import { useCourseCategories, useCourses } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

export default function CourseSlider() {
  const router = useRouter();
  const [activeCourse, setActiveCourse] = useState("All Courses");
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >();
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [swiperInitialized, setSwiperInitialized] = useState(false);

  const { data: categoriesData, isLoading: categoriesLoading } =
    useCourseCategories();
  const { data: coursesData, isLoading: coursesLoading } =
    useCourses(selectedCategoryId);

  const categories = categoriesData || [];
  const courseData = coursesData || [];

  const swiperRef = useRef<any>(null);

  const handleCategoryClick = (
    categoryName: string,
    categoryId: number | null
  ) => {
    setActiveCourse(categoryName);
    setSelectedCategoryId(categoryId ?? undefined);
  };

  const handleSwiperReachBeginning = () => {
    setIsBeginning(true);
    setIsEnd(false);
  };

  const handleSwiperReachEnd = () => {
    setIsEnd(true);
    setIsBeginning(false);
  };

  const handleSwiperSlideChange = (swiper: any) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    if (swiperRef.current) {
      setSwiperInitialized(true);
    }
  }, [swiperRef, activeCourse]);

  const handlePrev = () => {
    if (swiperInitialized && swiperRef.current?.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperInitialized && swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };
  if (categoriesLoading || coursesLoading) {
    return (
      <div className="flex flex-col items-center mt-10">
        {/* Skeleton for the category tabs */}
        <div className="flex justify-start w-full flex-nowrap">
          <Swiper
            ref={swiperRef}
            modules={[FreeMode, Mousewheel]}
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
            }}
            slidesPerView="auto"
            spaceBetween={0}
          >
            {[...Array(5)].map((_, index) => (
              <SwiperSlide key={index} style={{ width: "auto", height: "0px" }}>
                <Skeleton className="h-10 w-24 mx-2" />{" "}
                {/* Skeleton for category tabs */}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Skeleton for the course cards */}
        <div className="w-full relative sm:px-24 mt-4 sm:mt-0">
          <Swiper
            slidesPerView={1.5}
            spaceBetween={30}
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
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
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            modules={[FreeMode, Navigation, Mousewheel]}
            className="relative"
          >
            {[...Array(3)].map((_, index) => (
              <SwiperSlide key={index} className="md:mt-10">
                <div
                  className="flex flex-col product-card overflow-hidden bg-white rounded-2xl p-4 shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)]  hover:shadow-[0px_0px_22px_3px_rgba(0,_0,_0,_0.1)] transition-all duration-300 ease-in-out
"
                >
                  <Skeleton className="w-full h-36 rounded-xl" />
                  <div className="mt-4 flex flex-col">
                    <Skeleton className="h-6 w-3/4 mb-3" />
                    <div className="flex justify-between flex-wrap">
                      <Skeleton className="h-6 w-20" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <Skeleton className="h-4 w-1/2 mt-3" />
                    <div className="flex gap-2 mt-3">
                      {[...Array(2)].map((_, idx) => (
                        <Skeleton key={idx} className="h-6 w-16" />
                      ))}
                    </div>
                    <div className="flex mt-5 justify-between items-center">
                      <Skeleton className="h-10 w-24" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        No categories available.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="flex justify-start w-full flex-nowrap">
        <Swiper
          ref={swiperRef}
          modules={[FreeMode, Mousewheel]}
          freeMode={true}
          mousewheel={{
            forceToAxis: true,
            sensitivity: 1,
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
                onClick={() =>
                  handleCategoryClick(
                    course.maincategoryname,
                    course.maincategoryid
                  )
                }
                className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                  activeCourse === course.maincategoryname
                    ? "border-b-primary text-primary hover:text-primary/80"
                    : "text-black border-b-[#00b5ad1a] hover:text-[#595959]"
                }`}
                aria-label={`Select ${course.maincategoryname}`}
              >
                {course.maincategoryname}
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="w-full relative sm:px-24 mt-4 sm:mt-0">
        {courseData.length === 0 ? (
          <div className="flex flex-col justify-center items-center min-h-[200px] gap-6 pt-16 pb-28">
            <div className="w-56 md:w-64">
              <img
                src="/assets/nodata/no-data-1.webp"
                alt="No Data"
                className="w-full h-full"
              />
            </div>
            No courses available for this category.
          </div>
        ) : (
          <>
            <Swiper
              key={activeCourse}
              ref={swiperRef}
              slidesPerView={1.5}
              spaceBetween={30}
              freeMode={false}
              mousewheel={{
                forceToAxis: true,
                sensitivity: 1,
              }}
              navigation={{
                nextEl: ".course-next",
                prevEl: ".course-prev",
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
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
              }}
              modules={[FreeMode, Navigation, Mousewheel]}
              className="relative"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setTimeout(() => {
                  swiper.navigation?.update();
                }, 100);
              }}
              onReachBeginning={handleSwiperReachBeginning}
              onReachEnd={handleSwiperReachEnd}
              onSlideChange={handleSwiperSlideChange}
            >
              {courseData?.map((item: any, index: number) => (
                <SwiperSlide key={index} className="md:mt-10">
                  <CourseSliderCard
                    item={item}
                    detailPath={`/course-details/${item.slug}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              onClick={handlePrev}
              className={`hidden course-prev absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-primary text-white p-2 rounded-full hover:bg-primary/80 transition duration-300 w-12 h-12 md:flex items-center justify-center ${
                isBeginning ? "opacity-50" : ""
              }`}
              aria-label="Previous slide"
              disabled={isBeginning}
            >
              <IoArrowBackOutline className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className={`hidden course-next absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-primary text-white p-2 rounded-full hover:bg-primary/80 transition duration-300 w-12 h-12 md:flex items-center justify-center ${
                isEnd ? "opacity-50" : ""
              }`}
              aria-label="Next slide"
              disabled={isEnd}
            >
              <IoArrowForward className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
      {courseData.length > 0 && (
        <div
          className="flex gap-1 text-primary justify-center md:mt-4 font-semibold items-center cursor-pointer"
          onClick={() => {
            if (activeCourse === "All Courses") {
              router.push("/all-courses");
            } else {
              router.push(
                `/all-courses?mainCategory=${activeCourse}&categoryId=${selectedCategoryId}`
              );
            }
          }}
        >
          <p>View All</p>
          <IoArrowForward />
        </div>
      )}
    </div>
  );
}
