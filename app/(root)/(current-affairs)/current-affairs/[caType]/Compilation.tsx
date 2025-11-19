"use client"; // ← everything that needs hooks lives here

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import BreadCrumb from "@/components/shared/BreadCrumb";
import CAQuizCard from "@/components/shared/CAQuizCard";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { useCAData } from "@/services/api";

/* ---------- TYPES ---------- */
interface Year {
  id: number;
  year: number;
}

interface Month {
  id: number;
  month: string;
}

interface Quiz {
  slug: string;
  name: string;
  month_week?: string;
  month?: string;
  file?: string;
}

interface CADataReturn {
  data: Quiz[] | null;
  yearsData: { available_years: (string | number)[] } | null;
  isLoading: boolean;
  isError: boolean;
  isYearsLoading: boolean;
  isYearsError?: boolean;
  refetch: () => void;
}

/* ---------- SKELETON ---------- */
function CAQuizCardSkeleton() {
  return (
    <div className="w-full flex flex-col items-start gap-3 rounded-xl px-4 py-4 shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)]">
      <Skeleton className="h-6 w-3/4 rounded" />
      <Skeleton className="h-4 w-1/2 rounded" />
    </div>
  );
}

/* ---------- MAIN COMPONENT ---------- */
export default function Compilation({
  caType,
  mainCategorySlug,
}: {
  caType: string;
  mainCategorySlug: string;
}) {
  const router = useRouter();

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonthIndex = currentDate.getMonth();

  const fallbackYears: Year[] = [{ id: 1, year: currentYear }];

  const months: Month[] = [
    { id: 1, month: "January" },
    { id: 2, month: "February" },
    { id: 3, month: "March" },
    { id: 4, month: "April" },
    { id: 5, month: "May" },
    { id: 6, month: "June" },
    { id: 7, month: "July" },
    { id: 8, month: "August" },
    { id: 9, month: "September" },
    { id: 10, month: "October" },
    { id: 11, month: "November" },
    { id: 12, month: "December" },
  ];

  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [selectedMonth, setSelectedMonth] = useState<Month>(
    months[currentMonthIndex]
  );
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState<boolean>(false);
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] =
    useState<boolean>(false);
  const [availableYears, setAvailableYears] = useState<Year[]>(fallbackYears);

  const {
    data: quizData,
    yearsData,
    isLoading,
    isYearsLoading,
    refetch,
  } = useCAData(
    caType,
    mainCategorySlug,
    selectedYear,
    selectedMonth.id
  ) as CADataReturn;

  const requiresMonthFilter =
    caType !== "monthly-ca" && caType !== "monthly-ca-mcq";

  /* ---------- EFFECTS ---------- */
  useEffect(() => {
    if (
      yearsData &&
      yearsData.available_years &&
      yearsData.available_years.length > 0
    ) {
      const apiYears: Year[] = yearsData.available_years.map((year, index) => ({
        id: index + 1,
        year: Number(year),
      }));
      setAvailableYears(apiYears);

      if (!apiYears.some((y) => y.year === selectedYear)) {
        const mostRecentYear = Math.max(...apiYears.map((y) => y.year));
        setSelectedYear(mostRecentYear);
      }
    } else {
      setAvailableYears(fallbackYears);
      setSelectedYear(currentYear);
    }
  }, [yearsData, selectedYear, currentYear]);

  useEffect(() => {
    if (mainCategorySlug) refetch();
  }, [selectedYear, selectedMonth, mainCategorySlug, refetch]);

  /* ---------- HELPERS ---------- */
  const getCompilationTitle = (): string => {
    switch (caType) {
      case "weekly-ca":
        return "Weekly CA Compilation";
      case "monthly-ca":
        return "Monthly CA Compilation";
      case "monthly-ca-mcq":
        return "Monthly CA MCQ Compilation";
      case "weekly-quiz":
        return "Weekly Quiz";
      case "daily-news":
        return "Daily News";
      case "daily-news-quiz":
        return "Daily News Quiz";
      default:
        return "Current Affairs";
    }
  };

  const isMonthlyCA = caType === "monthly-ca";
  const isMonthlyMCQ = caType === "monthly-ca-mcq";

  const handleQuizCardClick = (weeklyCaSlug: string): void => {
    if (mainCategorySlug && caType) {
      if (caType !== "weekly-ca" && caType !== "monthly-ca") {
        router.push(
          `/current-affairs/${caType}/${mainCategorySlug}/quiz-list/${weeklyCaSlug}`
        );
      }
    }
  };

  /* ---------- RENDER ---------- */
  if (isLoading || isYearsLoading) {
    return (
      <div className="container mx-auto">
        <div className="w-full mb-20">
          <p className="text-2xl md:text-4xl font-medium mb-4 mt-10">
            {getCompilationTitle()}
          </p>
          <BreadCrumb
            path={[
              { name: "Home", path: "/" },
              { name: "Current Affairs", path: "/current-affairs" },
              {
                name: getCompilationTitle(),
                path: `/current-affairs/${caType}/${mainCategorySlug}`,
              },
            ]}
          />
          <div className="flex gap-4 mt-8">
            <Skeleton className="h-10 w-24 rounded-lg" />
            {requiresMonthFilter && (
              <Skeleton className="h-10 w-24 rounded-lg" />
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <CAQuizCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="w-full mb-20">
        <p className="text-2xl md:text-4xl font-medium mb-4 md:mt-10 mt-2">
          {getCompilationTitle()}
        </p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Current Affairs", path: "/current-affairs" },
            {
              name: getCompilationTitle(),
              path: `/current-affairs/${caType}/${mainCategorySlug}`,
            },
          ]}
        />

        <div className="flex gap-4 mt-8">
          {/* Year Dropdown */}
          <DropdownMenu onOpenChange={setIsYearDropdownOpen} modal={false}>
            <DropdownMenuTrigger className="flex items-center w-fit border rounded-lg px-4 py-1 bg-background hover:bg-accent">
              <p className="text-lg font-semibold">{selectedYear}</p>
              <ChevronDown
                className={`h-4 w-4 ml-2 transition-transform duration-300 ${
                  isYearDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </DropdownMenuTrigger>
            <DropdownMenuPortal>
              <DropdownMenuContent
                align="start"
                sideOffset={4}
                className="z-50"
              >
                {availableYears.map((year) => (
                  <DropdownMenuItem
                    key={year.id}
                    onClick={() => setSelectedYear(year.year)}
                    className="cursor-pointer"
                  >
                    {year.year}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenuPortal>
          </DropdownMenu>

          {/* Month Dropdown */}
          {requiresMonthFilter && (
            <DropdownMenu onOpenChange={setIsMonthDropdownOpen} modal={false}>
              <DropdownMenuTrigger className="flex items-center w-fit border rounded-lg px-4 py-1 bg-background hover:bg-accent">
                <p className="text-lg font-semibold">{selectedMonth.month}</p>
                <ChevronDown
                  className={`h-4 w-4 ml-2 transition-transform duration-300 ${
                    isMonthDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </DropdownMenuTrigger>
              <DropdownMenuPortal>
                <DropdownMenuContent
                  align="start"
                  sideOffset={4}
                  className="z-50"
                >
                  {months.map((month) => (
                    <DropdownMenuItem
                      key={month.id}
                      onClick={() => setSelectedMonth(month)}
                      className="cursor-pointer"
                    >
                      {month.month}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenuPortal>
            </DropdownMenu>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 line-clamp-1">
          {quizData && quizData.length > 0 ? (
            quizData.map((quiz, index) => (
              <div key={index} className="cursor-pointer">
                <CAQuizCard
                  title={quiz.name}
                  subtitle={
                    isMonthlyCA && isMonthlyMCQ
                      ? `Month: ${quiz.month}`
                      : `${quiz.month_week || quiz.month || ""}`
                  }
                  file={quiz?.file || ""}
                  showDownload={
                    caType === "weekly-ca" || caType === "monthly-ca"
                  }
                  quizName={quiz.name}
                  onClick={() => handleQuizCardClick(quiz?.slug)}
                />
              </div>
            ))
          ) : (
            <div className="col-span-4 text-center py-10">
              No quiz data available for the selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
