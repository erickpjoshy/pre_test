'use client';
import { IoChevronBackSharp, IoChevronForwardSharp } from 'react-icons/io5';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { useRef } from 'react';

interface MainCategory {
  id: number;
  name: string;
}
interface InfographicsCategoryProps {
  categories: MainCategory[];
  handleCategoryClick: (name: string, id: number | null) => void;
  activeCategory: string;
}

export default function InfographicsCategory({
  categories,
  handleCategoryClick,
  activeCategory,
}: InfographicsCategoryProps) {
  const swiperRef = useRef(null);

  return (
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
          nextEl: '.course-next',
          prevEl: '.course-prev',
        }}
        slidesPerView="auto"
        spaceBetween={0}
      >
        <SwiperSlide key="all-category" style={{ width: 'auto' }}>
          <button
            onClick={() => handleCategoryClick('All', null)}
            className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
              activeCategory === 'All'
                ? 'border-b-primary text-primary hover:text-primary/80'
                : 'text-black border-b-[#00b5ad1a] hover:text-[#595959]'
            }`}
            aria-label="Select All Category"
          >
            All
          </button>
        </SwiperSlide>
        {categories?.map((category: any, index: number) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <button
              onClick={() =>
                handleCategoryClick(
                  category.maincategoryname,
                  category.maincategoryid
                )
              }
              className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                activeCategory === category.maincategoryname
                  ? 'border-b-primary text-primary hover:text-primary/80'
                  : 'text-black border-b-[#00b5ad1a] hover:text-[#595959]'
              }`}
              aria-label={`Select ${category.maincategoryname}`}
            >
              {category.maincategoryname}
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
      <button className=" course-next absolute right-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center">
        <IoChevronForwardSharp className="text-[#C4CDD5]" />
      </button>
    </div>
  );
}
