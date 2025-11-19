'use client';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import UnifiedExamLayout from './examDetailsLayouts/UnifiedExamLayout';
import { GoChevronRight } from 'react-icons/go';
import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode, Mousewheel } from 'swiper/modules';
import { Skeleton } from '@/components/ui/skeleton';

const CATEGORY_SUPPORTED_SECTIONS = [
  'about',
  'syllabus',
  'pattern_and_syllabus',
  'pyq',
  'online_class',
  'offline_class',
  'psc',
  'exam_calendar',
];

export default function ExamDetailsLayout({
  cmsDetails,
  isLoading,
}: {
  cmsDetails: any;
  isLoading?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const swiperRef = useRef(null);

  const activeTabFromUrl = searchParams.get('tab') || '';
  const activeCategoryFromUrl = searchParams.get('category') || '';
  const cmsMainCategories = cmsDetails;

  // Initialize default tab if none is set
  useEffect(() => {
    if (isLoading || !cmsMainCategories?.sections?.length) return;

    const currentTab = searchParams.get('tab');
    const hasValidTab = cmsMainCategories.sections.some(
      (section: any) => section.name === currentTab
    );

    if (!hasValidTab) {
      const firstSection = cmsMainCategories.sections[0];
      if (firstSection) {
        const params = new URLSearchParams(searchParams.toString());
        params.set('tab', firstSection.name);

        if (CATEGORY_SUPPORTED_SECTIONS.includes(firstSection.type)) {
          const firstCategoryId = firstSection.categories?.[0]?.id?.toString();
          if (firstCategoryId) {
            params.set('category', firstCategoryId);
          }
        }

        // FIX: Use parentheses instead of backticks
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      }
    }
  }, [cmsMainCategories, isLoading, pathname, router]);

  const updateUrlParams = (updates: {
    tab?: string;
    category?: string | null;
  }) => {
    const newParams = new URLSearchParams(searchParams.toString());

    if (updates.tab !== undefined) {
      if (updates.tab) {
        newParams.set('tab', updates.tab);
      } else {
        newParams.delete('tab');
      }
    }

    if (updates.category !== undefined) {
      if (updates.category) {
        newParams.set('category', updates.category);
      } else {
        newParams.delete('category');
      }
    }

    // FIX: Use parentheses instead of backticks
    router.replace(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  const handleTabChange = (tabName: string) => {
    const newSection = cmsMainCategories?.sections?.find(
      (section: any) => section.name === tabName
    );

    if (!newSection) return;

    let newCategory: string | null = null;

    if (CATEGORY_SUPPORTED_SECTIONS.includes(newSection.type)) {
      if (newSection.categories?.length > 0) {
        newCategory = newSection.categories[0]?.id?.toString() || null;
      } else {
        newCategory = null;
      }
    }

    updateUrlParams({
      tab: tabName,
      category: newCategory,
    });
  };

  const handleCategoryChange = (categoryId: string) => {
    updateUrlParams({ category: categoryId });
  };

  if (isLoading || !cmsMainCategories?.sections) {
    return (
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-4 sm:col-span-1">
          <div className="flex-col hidden md:flex gap-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
          <div className="flex sm:hidden justify-start w-full flex-nowrap mt-10">
            <Swiper slidesPerView="auto" spaceBetween={10} freeMode={true}>
              {[...Array(5)].map((_, i) => (
                <SwiperSlide key={i} style={{ width: 'auto' }}>
                  <Skeleton className="h-10 w-32 mx-2" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <div className="col-span-4 sm:col-span-3">
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  const activeSection =
    cmsMainCategories.sections.find(
      (section: any) => section.name === activeTabFromUrl
    ) || cmsMainCategories.sections[0];

  return (
    <div>
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-4 sm:col-span-1">
          <div className="flex-col hidden md:flex gap-4">
            {cmsMainCategories.sections.map((section: any, index: number) => (
              <button
                key={index}
                onClick={() => handleTabChange(section.name)}
                className={`px-4 py-2 text-sm sm:text-base font-medium flex gap-4 items-center justify-between rounded-lg border cursor-pointer ${
                  activeTabFromUrl === section.name
                    ? 'text-primary bg-opal border-opal'
                    : 'text-[#8C8C8C] hover:text-primary border-transparent'
                }`}
              >
                <p>{section.name}</p>
                <GoChevronRight />
              </button>
            ))}
          </div>
          <div className="flex sm:hidden justify-start w-full flex-nowrap mt-10">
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
              {cmsMainCategories.sections.map((section: any, index: number) => (
                <SwiperSlide
                  key={index}
                  style={{ width: 'auto', height: '0px' }}
                >
                  <button
                    onClick={() => handleTabChange(section.name)}
                    className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                      activeTabFromUrl === section.name
                        ? 'border-b-primary text-primary hover:text-primary/80'
                        : 'text-black border-b-[#00b5ad1a] hover:text-[#595959]'
                    }`}
                  >
                    {section.name}
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <div className="col-span-4 sm:col-span-3">
          {activeSection && (
            <div>
              <UnifiedExamLayout
                layoutType={getLayoutType(activeSection.type)}
                categories={activeSection.categories || []}
                maincategorytype={activeSection.type}
                currentCategory={activeCategoryFromUrl}
                onCategoryChange={handleCategoryChange}
                onNavigate={path => router.push(path)}
                supportsCategories={CATEGORY_SUPPORTED_SECTIONS.includes(
                  activeSection.type
                )}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getLayoutType(sectionType: string): string {
  const layoutMap: { [key: string]: string } = {
    syllabus: 'tags',
    pattern_and_syllabus: 'tags',
    about: 'tags',
    pyq: 'tags',
    online_class: 'courses',
    offline_class: 'banners',
    psc: 'news',
    exam_calendar: 'programs',
  };

  return layoutMap[sectionType] || 'tags';
}
