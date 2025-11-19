'use client';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode, Pagination, Mousewheel } from 'swiper/modules';
import ProductSliderCard from './ProductSliderCard';
import ProductSliderCardSkeleton from './ProductSliderCardSkeleton'; // Import the skeleton component
import { useBooks, useProductCategories } from '@/services/api';
import { IoArrowForward } from 'react-icons/io5';
import { useRouter } from 'next/navigation';
interface courseInterface {
  id: number;
  name: string;
  slug: string;
}

export default function ProductSlider() {
  const router = useRouter();
  const [activeBook, setActiveBook] = useState('All');
  const [activeBookId, setActiveBookId] = useState<number | undefined>();
  const { data: categoryList = [] } = useProductCategories();
  const { data: bookList = { results: [] }, isLoading: bookListLoading } =
    useBooks(activeBookId);

  const swiperRef = useRef(null);

  const handleCategoryClick = (bookName: string, bookId: number | null) => {
    setActiveBook(bookName);
    setActiveBookId(bookId ?? undefined);
  };

  if (bookListLoading) {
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
              style={{ width: 'auto', height: '0px' }}
            >
              <button
                className="cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full border-b-[#00b5ad1a] hover:text-[#595959]"
                aria-label="Select All Courses"
              >
                All
              </button>
            </SwiperSlide>
            {categoryList?.map((course: courseInterface, index: number) => (
              <SwiperSlide key={index} style={{ width: 'auto', height: '0px' }}>
                <button
                  className="cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full border-b-[#00b5ad1a] hover:text-[#595959]"
                  aria-label={`Select ${course}`}
                >
                  {course?.name}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full relative">
          <Swiper
            slidesPerView={1.5}
            spaceBetween={30}
            freeMode={false}
            pagination={{
              clickable: true,
            }}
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
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            modules={[FreeMode, Pagination, Mousewheel]}
            className="relative"
          >
            {[...Array(4)].map((_, index) => (
              <SwiperSlide key={index}>
                <ProductSliderCardSkeleton />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    );
  }

  return (
    <div>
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
            navigation={{
              nextEl: '.course-next',
              prevEl: '.course-prev',
            }}
            slidesPerView="auto"
            spaceBetween={0}
          >
            <SwiperSlide
              key="all-courses"
              style={{ width: 'auto', height: '0px' }}
            >
              <button
                onClick={() => handleCategoryClick('All', null)}
                className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                  activeBook === 'All'
                    ? 'border-b-primary text-primary hover:text-primary/80'
                    : 'text-black border-b-[#00b5ad1a] hover:text-[#595959]'
                }`}
                aria-label="Select All Courses"
              >
                All
              </button>
            </SwiperSlide>
            {categoryList?.map((course: courseInterface, index: number) => (
              <SwiperSlide key={index} style={{ width: 'auto', height: '0px' }}>
                <button
                  onClick={() => handleCategoryClick(course.slug, course.id)}
                  className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                    activeBook === course.slug
                      ? 'border-b-primary text-primary hover:text-primary/80'
                      : 'text-black border-b-[#00b5ad1a] hover:text-[#595959]'
                  }`}
                  aria-label={`Select ${course}`}
                >
                  {course?.name}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full relative">
          {bookList?.results?.length > 0 ? (
            <Swiper
              slidesPerView={1.5}
              spaceBetween={30}
              freeMode={true}
              pagination={{
                clickable: true,
              }}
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
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
              }}
              modules={[FreeMode, Pagination, Mousewheel]}
              className="relative"
            >
              {bookList?.results?.map((item: any) => (
                <SwiperSlide key={item.id}>
                  <ProductSliderCard item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex justify-center items-center min-h-[200px]">
              No Products Available.
            </div>
          )}
        </div>
      </div>
      <div
        className="flex gap-1 text-primary justify-center font-semibold items-center cursor-pointer -mt-4"
        onClick={() => {
          if (activeBook === 'All') {
            router.push('/product-shop');
          } else {
            router.push(
              `/product-shop?mainCategory=${activeBook}&categoryId=${activeBookId}`
            );
          }
        }}
      >
        <p>View All</p>
        <IoArrowForward />
      </div>
    </div>
  );
}
