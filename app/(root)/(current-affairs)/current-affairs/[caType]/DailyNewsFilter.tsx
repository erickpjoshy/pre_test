import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IoChevronBackSharp, IoChevronForwardSharp } from "react-icons/io5";
import { useRef, useState, useCallback, useEffect } from "react";
import { MdOutlineTranslate } from "react-icons/md";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RangeCalendar } from "@/components/ui/calendar-rac";
import { getLocalTimeZone, today } from "@internationalized/date";
import type { DateRange } from "react-aria-components";
import { LuArrowRightLeft } from "react-icons/lu";
import { format } from "date-fns";
import { useLanguageList } from "@/services/api";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface Category {
  maincategoryname: string;
  maincategoryid: number;
  maincategory_slug: string;
}

interface Language {
  id: number;
  name: string;
  created: string;
}

interface TagOption {
  label: string;
  type: string | undefined;
}

interface DailyNewsFilterProps {
  categories: Category[];
  activeCourse: string | null;
  onCategoryClick: (name: string, slug: string | null) => void;
  isLoading: boolean;
  defaultCategory?: string;
  onLanguageChange?: (language: string) => void;
  onDateRangeChange?: (range: DateRange) => void;
  onTagChange?: (type: string | undefined) => void;
  selectedLanguage: string;
  selectedDateRange: DateRange;
  selectedTag?: string | undefined;
}

export default function DailyNewsFilter({
  categories = [],
  activeCourse,
  onCategoryClick,
  isLoading,
  defaultCategory,
  onLanguageChange,
  onDateRangeChange,
  onTagChange,
  selectedLanguage,
  selectedDateRange,
  selectedTag,
}: DailyNewsFilterProps) {
  const swiperRef = useRef<any>(null);
  const [activeTag, setActiveTag] = useState(0);
  const now = today(getLocalTimeZone());
  const [dateRange, setDateRange] = useState<DateRange>(selectedDateRange);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Define tags with their corresponding types
  const tags: TagOption[] = [
    { label: "Feed", type: undefined },
    { label: "Voice", type: "audio" },
    { label: "Video", type: "video" },
    { label: "PDF", type: "pdf" },
  ];

  const { data: languagesData } = useLanguageList();

  const languages = Array.isArray(languagesData)
    ? languagesData.filter(
        (lang): lang is Language =>
          typeof lang === "object" &&
          lang !== null &&
          "id" in lang &&
          "name" in lang
      )
    : [];

  // Find the selected language name
  const selectedLanguageName =
    languages.find((lang) => lang.id.toString() === selectedLanguage)?.name ||
    "English";

  useEffect(() => {
    if (defaultCategory && swiperRef.current) {
      const index = categories.findIndex(
        (cat) =>
          cat.maincategoryname.toLowerCase().replace(/\s+/g, "-") ===
          defaultCategory
      );
      if (index !== -1) {
        swiperRef.current.swiper.slideTo(index + 1);
      }
    }
  }, [defaultCategory, categories]);

  useEffect(() => {
    if (selectedTag) {
      const tagIndex = tags.findIndex((tag) => tag.type === selectedTag);
      if (tagIndex !== -1) {
        setActiveTag(tagIndex);
      }
    }
  }, [selectedTag]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    const calendar = document.querySelector(".calendar-dropdown");
    if (calendar && !calendar.contains(event.target as Node)) {
      setIsCalendarOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  const handleLanguageChange = (value: string) => {
    onLanguageChange?.(value);
  };

  const handleTagClick = (index: number) => {
    setActiveTag(index);
    onTagChange?.(tags[index].type);
  };

  const isDateInvalid = (date: any) => {
    return date.compare(now) > 0;
  };

  const handleDateRangeChange = (newRange: DateRange) => {
    const adjustedRange = {
      start: newRange.start,
      end: newRange.end.compare(now) > 0 ? now : newRange.end,
    };
    setDateRange(adjustedRange);
    onDateRangeChange?.(adjustedRange);
    setIsCalendarOpen(false);
  };

  const formatDateRange = () => {
    if (!dateRange) return "";
    const startDate = new Date(dateRange.start.toString());
    const endDate = new Date(dateRange.end.toString());
    return `${format(startDate, "do MMM yy")} - ${format(
      endDate,
      "do MMM yy"
    )}`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-pulse">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-center items-center relative px-8 w-full">
        <button
          className="course-prev absolute left-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center hover:bg-gray-50"
          aria-label="Previous courses"
        >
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
          <SwiperSlide key="all-courses" style={{ width: "auto", height: "0px" }}>
            <button
              onClick={() => onCategoryClick("All News", null)}
              className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full transition-colors ${
                activeCourse === "All News"
                  ? "border-b-primary text-primary hover:text-primary/80"
                  : "text-black border-b-[#00b5ad1a] hover:text-[#595959]"
              }`}
              aria-label="Select All News"
            >
              All News
            </button>
          </SwiperSlide>

          {categories.map((course: Category) => (
            <SwiperSlide key={course.maincategoryid} style={{ width: "auto", height: "0px" }}>
              <button
                onClick={() =>
                  onCategoryClick(
                    course.maincategoryname,
                    course.maincategory_slug
                  )
                }
                className={`cursor-pointer text-sm border-b-[2px] px-8 pb-3 w-full transition-colors ${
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

        <button
          className="course-next absolute right-0 top-0 border rounded-md w-6 h-6 flex items-center justify-center hover:bg-gray-50"
          aria-label="Next courses"
        >
          <IoChevronForwardSharp className="text-[#C4CDD5]" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full mt-4">
          <Swiper
            modules={[FreeMode, Mousewheel]}
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
            }}
            slidesPerView="auto"
            spaceBetween={10}
            className="flex-1"
          >
            {tags.map((tag, index) => (
              <SwiperSlide key={index} style={{ width: "auto", height: "0px" }}>
                <button
                  className={`${
                    index === activeTag
                      ? "bg-primary text-white"
                      : "bg-[#EFEFF2] text-black hover:bg-gray-200"
                  } rounded-full px-6 py-3 text-xs font-normal transition-colors`}
                  onClick={() => handleTagClick(index)}
                  aria-label={`Select ${tag.label} filter`}
                >
                  {tag.label}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="flex flex-col md:flex-row  gap-2 md:gap-4 items-start md:items-center mt-2 md:mt-0">
          <div className="flex items-center gap-2">
            <DropdownMenu
              modal={false}
              onOpenChange={(open) => setIsDropdownOpen(open)}
            >
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className=" justify-between rounded-xl"
                >
                  <div className="flex items-center gap-1">
                    <MdOutlineTranslate className="mr-1" />
                    <p className="font-normal">{selectedLanguageName}</p>
                  </div>
                  <ChevronDown
                    className={`ml-2 h-4 w-4 opacity-50 transition-transform ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[180px] ml-5 md:ml-0">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.id}
                    onSelect={() => handleLanguageChange(lang.id.toString())}
                    className="cursor-pointer"
                  >
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="relative">
            <button
              className="rounded-xl px-4 py-2 border text-sm font-normal flex gap-2 items-center hover:bg-gray-50 transition-colors"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              aria-label="Open date range picker"
            >
              <span className="whitespace-nowrap">{formatDateRange()}</span>
              <LuArrowRightLeft className="md:ml-3" />
            </button>

            {isCalendarOpen && (
              <div className="absolute z-50 mt-2 -ml-8 md:ml-0 calendar-dropdown">
                <div className="bg-white p-1 rounded-lg shadow-lg border ml-8 md:ml-0">
                  <RangeCalendar
                    value={dateRange}
                    onChange={handleDateRangeChange}
                    isDateUnavailable={isDateInvalid}
                    maxValue={now}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}