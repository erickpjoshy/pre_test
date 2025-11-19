'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SlArrowRight } from 'react-icons/sl';
import { Swiper, SwiperSlide, SwiperRef } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useCurrentAffairsCategories } from '@/services/api';
import { useRouter } from 'next/navigation';

// --- Types ---
interface SubCategory {
  subcategoryname: string;
  subcategorydesc: string;
  subcategoryimage: string;
  slug: string;
  isQuizCategory?: boolean;
}

interface Affairs {
  daily_news: boolean;
  daily_news_quiz: boolean;
  weekly_ca_compilation: boolean;
  monthly_ca_compilation: boolean;
  monthly_ca_mcq_compilation: boolean;
  weekly_quiz: boolean;
}

interface MainCategory {
  maincategoryid: number;
  maincategoryname: string;
  maincategoryimage: string;
  maincategory_web_image: string;
  affairs: Affairs;
}

// --- Static Data ---
const COMMON_SUB_CATEGORIES: readonly SubCategory[] = [
  {
    subcategoryname: 'Daily News',
    subcategorydesc:
      'Stay updated with the latest headlines and breaking news every day!',
    subcategoryimage: '/assets/current_affairs/daily_news.webp',
    slug: 'daily-news',
  },
  {
    subcategoryname: 'Daily News Quiz',
    subcategorydesc:
      "Test your knowledge with today's daily news quiz question!",
    subcategoryimage: '/assets/current_affairs/daily_news_quiz.webp',
    slug: 'daily-news-quiz',
    isQuizCategory: true,
  },
  {
    subcategoryname: 'Weekly News Compilation',
    subcategorydesc: 'A weekly roundup of important current affairs.',
    subcategoryimage: '/assets/current_affairs/weekly_news_comp.webp',
    slug: 'weekly-ca',
  },
  {
    subcategoryname: 'Weekly News Quiz',
    subcategorydesc: 'Test your weekly current affairs knowledge!',
    subcategoryimage: '/assets/current_affairs/weekly_news_quiz.webp',
    slug: 'weekly-quiz',
  },
  {
    subcategoryname: 'Monthly News Compilation',
    subcategorydesc: 'Comprehensive monthly current affairs summary.',
    subcategoryimage: '/assets/current_affairs/monthly_news_comp.webp',
    slug: 'monthly-ca',
  },
  {
    subcategoryname: 'Monthly News Quiz',
    subcategorydesc: 'Monthly quiz to test your CA retention!',
    subcategoryimage: '/assets/current_affairs/monthly_news_quiz.webp',
    slug: 'monthly-ca-mcq',
  },
];

// Mapping between affairs keys and subcategory slugs
const AFFAIRS_MAPPING: Record<keyof Affairs, string> = {
  daily_news: 'daily-news',
  daily_news_quiz: 'daily-news-quiz',
  weekly_ca_compilation: 'weekly-ca',
  monthly_ca_compilation: 'monthly-ca',
  monthly_ca_mcq_compilation: 'monthly-ca-mcq',
  weekly_quiz: 'weekly-quiz',
};

// Optional: Define router state type (for clarity)
interface NavigationState {
  from: string;
  mainCategorySlug: string;
  subCategorySlug: string;
}

export default function CurrentAffairsCategoryTab() {
  const router = useRouter();
  const swiperRef = useRef<SwiperRef>(null);
  const [activeTab, setActiveTab] = useState<number | null>(null);

  // Assume your hook returns MainCategory[] or undefined
  const { data: categories = [], isLoading: categoriesLoading } =
    useCurrentAffairsCategories() as {
      data: MainCategory[] | undefined;
      isLoading: boolean;
    };

  // ✅ Memoize processed categories with correct typing
  const processedCategories: MainCategory[] = useMemo(() => {
    return (categories ?? []).map(category => ({
      ...category,
      slug: category.maincategoryname.toLowerCase().replace(/\s+/g, '-'),
    }));
  }, [categories]);

  // ✅ Get filtered subcategories for active category
  const getFilteredSubCategories = useMemo(() => {
    if (!activeTab) return [];

    const activeCategory = processedCategories.find(
      cat => cat.maincategoryid === activeTab
    );

    if (!activeCategory?.affairs) return [];

    // Filter COMMON_SUB_CATEGORIES based on affairs configuration
    return COMMON_SUB_CATEGORIES.filter(subCategory => {
      const affairsKey = Object.keys(AFFAIRS_MAPPING).find(
        key => AFFAIRS_MAPPING[key as keyof Affairs] === subCategory.slug
      ) as keyof Affairs;

      return activeCategory.affairs[affairsKey] === true;
    });
  }, [activeTab, processedCategories]);

  // Set initial active tab
  useEffect(() => {
    if (processedCategories.length > 0 && activeTab === null) {
      setActiveTab(processedCategories[0].maincategoryid);
    }
  }, [processedCategories, activeTab]);

  const handleSubCategoryClick = (
    mainCategorySlug: string,
    subCategory: SubCategory
  ) => {
    const state: NavigationState = {
      from: 'categoryTab',
      mainCategorySlug,
      subCategorySlug: subCategory.slug,
    };

    if (subCategory.isQuizCategory) {
      router.push(`/quiz-category/${mainCategorySlug}`);
      return;
    }

    router.push(`/current-affairs/${subCategory.slug}/${mainCategorySlug}`);
  };

  if (categoriesLoading) {
    return (
      <div className="mt-12">
        <div className="animate-pulse h-8 bg-gray-200/40 rounded w-1/4 mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
          <div className="md:col-span-2 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200/40 rounded"></div>
            ))}
          </div>
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200/40 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const activeCategory = processedCategories.find(
    cat => cat.maincategoryid === activeTab
  );

  // Safety: if no active category, show nothing or fallback
  if (!activeCategory) {
    return <div className="mt-12">No category available.</div>;
  }

  const mainCategorySlug = activeCategory.maincategoryname
    .toLowerCase()
    .replace(/\s+/g, '-');

  return (
    <div className="mt-12">
      {/* Desktop View */}
      <div className="hidden md:grid md:grid-cols-8 gap-4">
        <div className="col-span-2 flex flex-col">
          {processedCategories.map(category => (
            <button
              key={category.maincategoryid}
              onClick={() => setActiveTab(category.maincategoryid)}
              className={`px-4 py-3 text-sm sm:text-base font-medium flex gap-4 items-center border-b border-[#0000001a] transition-colors ${
                activeTab === category.maincategoryid
                  ? 'text-primary bg-opal'
                  : 'text-[#8C8C8C] hover:text-primary'
              }`}
              aria-selected={activeTab === category.maincategoryid}
            >
              <div className="h-8 w-8 sm:h-10 sm:w-10">
                <img
                  src={category.maincategory_web_image}
                  alt={category.maincategoryname}
                  className="w-full h-full object-contain"
                />
              </div>
              <span>{category.maincategoryname}</span>
            </button>
          ))}
        </div>

        <div className="col-span-6">
          {getFilteredSubCategories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {getFilteredSubCategories.map(sub => (
                <div
                  key={sub.slug}
                  onClick={() => handleSubCategoryClick(mainCategorySlug, sub)}
                  className="p-4 sm:p-6 bg-white rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300"
                  style={{
                    boxShadow: '0px 4px 35px 0px rgba(116, 116, 116, 0.06)',
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleSubCategoryClick(mainCategorySlug, sub);
                    }
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={sub.subcategoryimage}
                      alt={sub.subcategoryname}
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium truncate">
                        {sub.subcategoryname}
                      </p>
                      <p className="text-[#595959] text-xs line-clamp-2">
                        {sub.subcategorydesc}
                      </p>
                    </div>
                    <SlArrowRight className="text-gray-500 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No current affairs content available for this category.
            </div>
          )}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="relative overflow-hidden pb-2">
          <Swiper
            ref={swiperRef}
            modules={[FreeMode, Mousewheel]}
            freeMode={true}
            mousewheel={{ forceToAxis: true, sensitivity: 1 }}
            slidesPerView="auto"
            spaceBetween={8}
            className="pb-2"
          >
            {processedCategories.map(category => (
              <SwiperSlide
                key={category.maincategoryid}
                style={{ width: 'auto' }}
              >
                <button
                  onClick={() => setActiveTab(category.maincategoryid)}
                  className={`px-4 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-colors ${
                    activeTab === category.maincategoryid
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                  aria-selected={activeTab === category.maincategoryid}
                >
                  {category.maincategoryname}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {getFilteredSubCategories.length > 0 ? (
            getFilteredSubCategories.map(sub => (
              <div
                key={sub.slug}
                onClick={() => handleSubCategoryClick(mainCategorySlug, sub)}
                className="p-4 bg-white rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleSubCategoryClick(mainCategorySlug, sub);
                  }
                }}
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={sub.subcategoryimage}
                    alt={sub.subcategoryname}
                    className="w-10 h-10 object-contain"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {sub.subcategoryname}
                    </p>
                    <p className="text-[#595959] text-xs line-clamp-2">
                      {sub.subcategorydesc}
                    </p>
                  </div>
                  <SlArrowRight className="text-gray-500 flex-shrink-0" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">
              No current affairs content available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
