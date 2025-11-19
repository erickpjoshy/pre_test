"use client";

import { useEffect, useRef, useState } from "react";
import { SlArrowRight } from "react-icons/sl";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import { useTestSeriesCategories } from "@/services/api";
import NoDataPage from "@/components/shared/NoDataPage";
import { useRouter } from "next/navigation";

interface SubCategory {
  subcategoryid: number;
  subcategoryname: string;
  subcategorydesc: string;
  subcategoryimage: string;
  subcategory_web_image: string;
  subcategory_slug: string;
}

interface MainCategory {
  maincategoryid: number;
  maincategoryname: string;
  maincategorydesc: string;
  maincategoryimage: string;
  maincategory_web_image: string;
  maincategory_slug: string;
  subCategory: SubCategory[];
}

export default function TestSeriesCategoryTab() {
  const router = useRouter();
  const swiperRef = useRef<SwiperRef>(null);
  const [activeTab, setActiveTab] = useState<number | null>(null);
  const [processedCategories, setProcessedCategories] = useState<
    MainCategory[]
  >([]);

  const { data: categoriesData, isLoading: categoriesLoading } =
    useTestSeriesCategories();

  useEffect(() => {
    if (categoriesData) {
      // Process categories to include slug (if needed)
      const processed = categoriesData.map((category: MainCategory) => ({
        ...category,
        slug: category.maincategoryname.toLowerCase().replace(/\s+/g, "-"),
      }));
      setProcessedCategories(processed);

      // Set the initial active tab if not already set
      if (!activeTab && processed.length > 0) {
        setActiveTab(processed[0].maincategoryid);
      }
    }
  }, [categoriesData]);

  const handleSubCategoryClick = (
    testSeriesMainCategorySlug: string,
    testSeriesSlug: string
  ) => {
    router.push(`/test-series/${testSeriesMainCategorySlug}/${testSeriesSlug}`);
  };

  const activeCategory = processedCategories.find(
    (category) => category.maincategoryid === activeTab
  );

  if (categoriesLoading) {
    return <div>Loading...</div>;
  }

  if (!categoriesData || categoriesData.length === 0) {
    return <div>No categories found.</div>;
  }

  return (
    <div className="mt-12">
      {/* Tab Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
        <div className="md:col-span-2 flex-col hidden md:flex">
          {processedCategories.map((category) => (
            <button
              key={category.maincategoryid}
              onClick={() => setActiveTab(category.maincategoryid)}
              className={`px-4 py-3 text-sm sm:text-base font-medium flex gap-4 items-center border-b-[1px] border-b-[#0000001a] ${
                activeTab === category.maincategoryid
                  ? "text-primary hover:text-[#8C8C8C] bg-opal"
                  : "text-[#8C8C8C] hover:text-primary"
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
              nextEl: ".course-next",
              prevEl: ".course-prev",
            }}
            slidesPerView="auto"
            spaceBetween={0}
          >
            {processedCategories.map((category, index) => (
              <SwiperSlide key={index} style={{ width: "auto" }}>
                <button
                  onClick={() => setActiveTab(category.maincategoryid)}
                  className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full ${
                    activeTab === category.maincategoryid
                      ? "border-b-primary text-primary hover:text-primary/80"
                      : "text-black border-b-[#00b5ad1a] hover:text-[#595959]"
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
              {activeCategory?.subCategory.map((sub) => (
                <div
                  key={sub.subcategoryid}
                  onClick={() => {
                    if (activeCategory) {
                      handleSubCategoryClick(
                        activeCategory.maincategory_slug,
                        sub.subcategory_slug
                      );
                    }
                  }}
                  className="p-4 sm:p-6 bg-white rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300"
                  style={{
                    boxShadow: "0px 4px 35px 0px rgba(116, 116, 116, 0.06)",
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
            <div className="-mt-10">
              <NoDataPage
                title="No Subcategories"
                desc=" No subcategories found for the selected category"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
