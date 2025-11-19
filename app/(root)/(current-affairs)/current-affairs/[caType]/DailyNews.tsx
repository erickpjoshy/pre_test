"use client";

import { useEffect, useState } from "react";
import {
  useParams,
  useSearchParams,
  useRouter,
  usePathname,
} from "next/navigation";
import { DateRange } from "react-aria-components";
import { getLocalTimeZone, today, parseDate } from "@internationalized/date";

import { useCategories, useNews, useLanguageList } from "@/services/api";
import BreadCrumb from "@/components/shared/BreadCrumb";
import DailyNewsFilter from "./DailyNewsFilter";
import DailyNewsResults from "./DailyNewsResults";

// --- Types ---
interface Language {
  id: number;
  name: string;
  created: string;
}

interface MainCategory {
  maincategoryid: number;
  maincategoryname: string;
  maincategoryimage?: string;
  maincategory_web_image?: string;
  maincategory_slug: string;
}

interface NewsItem {
  type: string;
  news: {
    id: number;
    language_type: string;
    news_type: "video" | "audio" | "pdf";
    file: string | null;
    video_url: string | null;
    image: string | null;
    date: string;
    time: string;
    read_field: string;
    title: string;
    description: string;
    created: string;
    slug: string;
    main_category: number;
  };
}

interface NewsData {
  count: number;
  next: string | null;
  previous: string | null;
  results: NewsItem[];
  total?: number;
  page?: number;
  pageSize?: number;
}

type UrlParamUpdates = Partial<Record<string, string | undefined>>;

// --- Helper ---
function isValidDate(dateStr: string): boolean {
  try {
    parseDate(dateStr);
    return true;
  } catch {
    return false;
  }
}

// --- Component ---
export default function DailyNews({
  mainCategorySlug,
}: {
  mainCategorySlug?: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // ✅ Parse search params with fallbacks
  const languageParam = searchParams.get("language");
  const pageParam = searchParams.get("page");
  const pageSizeParam = searchParams.get("pageSize");
  const newsType = searchParams.get("type") || undefined;
  const startDateParam = searchParams.get("startDate");
  const endDateParam = searchParams.get("endDate");

  const languageId = languageParam ?? "";
  const page = pageParam ? parseInt(pageParam, 10) || 1 : 1;
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) || 10 : 10;

  // ✅ Date handling
  const now = today(getLocalTimeZone());
  const firstDayOfMonth = now.set({ day: 1 });

  const [dateRange, setDateRange] = useState<DateRange>({
    start:
      startDateParam && isValidDate(startDateParam)
        ? parseDate(startDateParam)
        : firstDayOfMonth,
    end:
      endDateParam && isValidDate(endDateParam) ? parseDate(endDateParam) : now,
  });

  const [activeCourse, setActiveCourse] = useState<string>("All News");

  // ✅ API calls with explicit typing
  const { data: categories = [], isLoading: categoriesLoading } =
    useCategories() as { data: MainCategory[] | undefined; isLoading: boolean };

  const { data: languagesData } = useLanguageList();
  const languages: Language[] = Array.isArray(languagesData)
    ? languagesData.filter(
        (lang): lang is Language =>
          lang !== null &&
          typeof lang === "object" &&
          "id" in lang &&
          "name" in lang &&
          typeof lang.id === "number" &&
          typeof lang.name === "string"
      )
    : [];

  // ✅ Parse language ID safely for API
  const parsedLanguageId = languageId ? parseInt(languageId, 10) : undefined;
  const validLanguageId = isNaN(parsedLanguageId as number)
    ? undefined
    : parsedLanguageId;

  const { data: newsData, isLoading: newsLoading } = useNews(
    validLanguageId,
    page,
    pageSize,
    mainCategorySlug,
    newsType,
    dateRange.end.toString(),
    dateRange.start.toString()
  ) as { data: NewsData | undefined; isLoading: boolean };

  // ✅ Set default language if missing or invalid
  useEffect(() => {
    if (languages.length > 0) {
      const hasValidLanguage = languageId
        ? languages.some((lang) => lang.id.toString() === languageId)
        : false;

      if (!hasValidLanguage) {
        const defaultLangId = languages[0].id.toString();
        updateUrlParams({ language: defaultLangId });
      }
    }
  }, [languages, languageId]);

  // ✅ Sync active course with URL category
  useEffect(() => {
    if (categories.length > 0 && mainCategorySlug) {
      const matched = categories.find(
        (cat) =>
          cat.maincategoryname.toLowerCase().replace(/\s+/g, "-") ===
          mainCategorySlug
      );
      setActiveCourse(matched ? matched.maincategoryname : "All News");
    } else {
      setActiveCourse("All News");
    }
  }, [categories, mainCategorySlug]);

  // ✅ Update URL safely
  const updateUrlParams = (updates: UrlParamUpdates) => {
    const newParams = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });

    const queryString = newParams.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(newUrl);
  };

  // ✅ Handlers
  const handleCategoryClick = (name: string, slug: string | null) => {
    setActiveCourse(name);
    const newPath = slug
      ? `/current-affairs/daily-news/${slug}`
      : `/current-affairs/daily-news`;
    router.push(newPath);
  };

  const handleLanguageChange = (language: string) => {
    updateUrlParams({ language });
  };

  const handleDateRangeChange = (range: DateRange) => {
    setDateRange(range);
    updateUrlParams({
      startDate: range.start.toString(),
      endDate: range.end.toString(),
    });
  };

  const handleTagChange = (tag: string | undefined) => {
    updateUrlParams({ type: tag });
  };

  const handlePageChange = (newPage: number) => {
    updateUrlParams({ page: newPage.toString() });
  };

  return (
    <div className="container mx-auto px-4">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4 mt-10">Daily News</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Current Affairs", path: "/current-affairs" },
            {
              name: "Daily News",
              path: `/current-affairs/daily-news${
                mainCategorySlug ? `/${mainCategorySlug}` : ""
              }`,
            },
          ]}
        />
      </div>
      <div className="mt-8">
        <DailyNewsFilter
          categories={categories}
          activeCourse={activeCourse}
          onCategoryClick={handleCategoryClick}
          isLoading={categoriesLoading}
          defaultCategory={mainCategorySlug}
          onLanguageChange={handleLanguageChange}
          onDateRangeChange={handleDateRangeChange}
          onTagChange={handleTagChange}
          selectedLanguage={languageId}
          selectedDateRange={dateRange}
          selectedTag={newsType}
        />
        <DailyNewsResults
          newsData={newsData}
          isLoading={newsLoading}
          onPageChange={handlePageChange}
          currentPage={page}
        />
      </div>
    </div>
  );
}
