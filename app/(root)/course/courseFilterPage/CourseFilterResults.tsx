import { useRef, useEffect } from "react";
import CourseSliderCardTwo from "@/components/shared/CourseSliderCardTwo";
import { IoChevronBackSharp, IoChevronForwardSharp } from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface CourseFilterResultsProps {
  categories: MainCategory[];
  handleCategoryClick: (name: string, id: number | null) => void;
  activeCourse: string;
  courses: Course[]; // Add courses prop to pass API data
  isLoading: boolean; // Add isLoading prop to handle loading state
  hasMore: boolean; // Add hasMore prop to indicate if there are more courses to load
  onLoadMore: () => void; // Add onLoadMore prop to load more courses
}

// Define the MainCategory interface
interface MainCategory {
  id: number;
  name: string;
}

// Define the Course interface based on the API response
interface Course {
  id: number;
  slug: string;
  name: string;
  mrp: number;
  sale_price: number;
  thumbnail_image: string;
  start_date: string;
  end_date: string;
  language: { id: number; name: string }[];
  subject: { id: number; name: string }[];
  main_category: number;
  sub_category: number;
  sub_category_name: string;
  main_category_name: string;
  formatted_start_date: string;
  formatted_end_date: string;
  average_rating: number;
  is_saved: boolean;
  free_course: boolean;
}

export default function CourseFilterResults({
  categories,
  handleCategoryClick,
  activeCourse,
  courses,
  isLoading,
  hasMore,
  onLoadMore,
}: CourseFilterResultsProps) {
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

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-center relative px-8 w-full mt-2">
        <button className="course-prev absolute left-0 top-0 border rounded-md w-6 h-6  flex items-center justify-center">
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
          <SwiperSlide key="all-courses" style={{ width: "auto" }}>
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
            <SwiperSlide key={index} style={{ width: "auto" }}>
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
        <button className=" course-next absolute right-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
          <IoChevronForwardSharp className="text-[#C4CDD5]" />
        </button>
      </div>

      {/* Display loading state if data is being fetched */}
      {isLoading ? (
        <div className="w-full relative grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6 mb-10">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="flex flex-col product-card overflow-hidden bg-white rounded-2xl p-2 md:p-4 shadow-lg"
            >
              <Skeleton className="swiper-img-container overflow-hidden w-full rounded-xl h-20 sm:h-36" />
              <div className="mt-2 md:mt-4">
                <Skeleton className="h-4 w-3/4 mb-2 md:mb-4" />
                <div className="flex justify-between flex-wrap gap-2 md:gap-0">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
                <div className="py-2 md:py-4 flex items-start md:items-center gap-1 text-[10px] md:text-[13px]">
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <div className="flex gap-1 md:gap-2 flex-wrap">
                  {[...Array(2)].map((_, idx) => (
                    <Skeleton key={idx} className="h-4 w-1/4" />
                  ))}
                </div>
                <div className="flex mt-2 md:mt-5 justify-between md:mb-2 items-center">
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full relative">
          {/* Show message if no courses are available */}
          {courses?.length === 0 ? (
            <div className="text-center py-10 text-gray-500 my-20 md:my-20 flex flex-col items-center gap-6">
              <div className="w-56 md:w-64">
                <img
                  src="/assets/nodata/no-data-2.webp"
                  alt="No Data"
                  className="w-full h-full"
                />
              </div>
              No courses found. Please try adjusting your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6 mb-10">
              {courses?.map((course) => (
                <CourseSliderCardTwo
                  key={course.id}
                  item={{
                    image: course.thumbnail_image,
                    title: course.name,
                    category: course.main_category_name,
                    review: course.average_rating,
                    from: course.formatted_start_date,
                    to: course.formatted_end_date,
                    price: course.mrp,
                    offerprice: course.sale_price,
                    location: "tcr", // Default location (can be updated if available in API)
                    langauges: course.language.map((lang) => lang.name), // Map languages to an array of names
                    start_date: course.start_date,
                    end_date: course.end_date,
                    main_category_name: course.main_category_name,
                    free_course: course.free_course,
                  }}
                  deatilpath={`/course-details/${course?.slug}`} // Dynamic path for course details
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Loading indicator and intersection observer target */}
      <div ref={loadMoreRef} className="w-full py-4 text-center">
        {isLoading && (
          <div className="text-gray-500">Loading more courses...</div>
        )}
        {!isLoading && hasMore && <div className="h-10"></div>}
        {/* {!isLoading && !hasMore && courses.length > 0 && (
          <div className="text-gray-500">No more courses to load</div>
        )} */}
      </div>
    </div>
  );
}
