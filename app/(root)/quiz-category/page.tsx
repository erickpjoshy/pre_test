'use client';

import BreadCrumb from '@/components/shared/BreadCrumb';
import { Skeleton } from '@/components/ui/skeleton';
import { useDailyQuizCategories } from '@/services/api';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import { useParams, useRouter } from 'next/navigation';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useEffect, useRef, useState } from 'react';
import { SlArrowRight } from 'react-icons/sl';

interface SubCategory {
  subcategoryname: string;
  subcategorydesc: string;
  subcategory_web_image: string;
  subcategory_slug: string;
}

interface MainCategory {
  maincategoryid: number;
  maincategoryname: string;
  maincategory_web_image: string;
  maincategory_slug?: string;
  subCategory: SubCategory[];
}
export default function QuizCtegories() {
  const router = useRouter();
  const params = useParams();
  const mainCategorySlug = params.mainCategorySlug as string;
  const { data: categoriesData, isLoading: categoriesLoading } =
    useDailyQuizCategories();
  const tabData: MainCategory[] = categoriesData || [];
  const swiperRef = useRef<SwiperRef>(null);

  const [activeTab, setActiveTab] = useState<
    MainCategory['maincategoryid'] | null
  >(null);

  // Set active tab based on URL slug when data loads or slug changes
  useEffect(() => {
    if (tabData.length > 0) {
      if (mainCategorySlug) {
        const matchingCategory = tabData.find(
          tab => tab.maincategory_slug === mainCategorySlug
        );
        if (matchingCategory) {
          setActiveTab(matchingCategory.maincategoryid);
          return;
        }
      }
      // Fallback to first tab if no slug or no match
      setActiveTab(tabData[0].maincategoryid);
    }
  }, [tabData, mainCategorySlug]);

  const handleTabChange = (categoryId: number) => {
    const category = tabData.find(tab => tab.maincategoryid === categoryId);
    if (category) {
      setActiveTab(categoryId);
      router.push(`/quiz-category/${category.maincategory_slug}`);
    }
  };

  const activeCategory = tabData.find(tab => tab.maincategoryid === activeTab);

  const handleSubCategoryClick = (
    mainCategorySlug: string,
    subCategorySlug: string
  ) => {
    router.push(`/quiz-category/${mainCategorySlug}/${subCategorySlug}`);
  };

  if (categoriesLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        Loading...
      </div>
    );
  }

  if (!categoriesData || categoriesData.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        No categories found.
      </div>
    );
  }
  return (
    <div>
      <div className="container mx-auto">
        <p className="text-4xl font-medium mb-4">Daily quiz</p>
        <BreadCrumb
          path={[
            { name: 'Home', path: '/' },
            { name: 'Daily Quiz', path: `/quiz-category` },
          ]}
        />

        <div className="mt-12">
          {/* Tab Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
            <div className="md:col-span-2 flex-col hidden md:flex">
              {tabData?.map(category => (
                <button
                  key={category.maincategoryid}
                  onClick={() => handleTabChange(category.maincategoryid)}
                  className={`px-4 py-3 text-sm sm:text-base font-medium flex gap-4 items-center border-b-[1px] border-b-[#0000001a] ${
                    activeTab === category.maincategoryid
                      ? 'text-primary hover:text-[#8C8C8C] bg-opal'
                      : 'text-[#8C8C8C] hover:text-primary'
                  }`}
                >
                  <div className="h-8 w-8 sm:h-10 sm:w-10">
                    <img
                      src={category.maincategory_web_image}
                      alt={category.maincategoryname}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p>{category.maincategoryname}</p>
                </button>
              ))}
            </div>
            <div className="flex sm:hidden justify-start w-full flex-nowrap">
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
                {tabData.map((category, index) => (
                  <SwiperSlide
                    key={index}
                    style={{ width: 'auto', height: '0px' }}
                  >
                    <button
                      onClick={() => handleTabChange(category.maincategoryid)}
                      className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                        activeTab === category.maincategoryid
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
            </div>
            {/* Tab Content */}
            <div className="md:col-span-6">
              {activeCategory?.subCategory &&
              activeCategory.subCategory.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCategory?.subCategory.map(sub => (
                    <div
                      key={sub.subcategoryname}
                      onClick={() => {
                        if (activeCategory?.maincategory_slug) {
                          handleSubCategoryClick(
                            activeCategory.maincategory_slug,
                            sub.subcategory_slug
                          );
                        }
                      }}
                      className="p-4 sm:p-6 bg-white rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300"
                      style={{
                        boxShadow: '0px 4px 35px 0px rgba(116, 116, 116, 0.06)',
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        <img
                          src={sub.subcategory_web_image}
                          alt={sub.subcategoryname}
                          className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                        />
                        <div className="w-full">
                          <p className="text-sm sm:text-base font-medium">
                            {sub.subcategoryname}
                          </p>
                          <p className="text-[#595959] text-xs line-clamp-2 text-ellipsis">
                            {sub.subcategorydesc}
                          </p>
                        </div>
                        <div className="flex items-center justify-end">
                          <SlArrowRight />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm sm:text-base text-[#595959] flex items-center justify-center h-full">
                  No subcategories found for the selected category.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
