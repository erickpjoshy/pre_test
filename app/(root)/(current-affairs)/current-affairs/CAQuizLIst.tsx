"use client";

import BreadCrumb from "@/components/shared/BreadCrumb";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaPlay } from "react-icons/fa";
import { GoQuestion } from "react-icons/go";
import { GoDotFill } from "react-icons/go";
import { IoMdTime } from "react-icons/io";
import { IoAnalyticsSharp, IoCheckmarkCircle } from "react-icons/io5";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { Skeleton } from "@/components/ui/skeleton";
import { useCAQuizList, CAQuiz, CompletedCAQuiz } from "@/services/api";

function formatTime(timeString: string): React.ReactNode {
  const [hours, minutes, seconds] = timeString.split(":").map(Number);

  return (
    <>
      {hours > 0 && <span>{hours} hr </span>}
      {minutes > 0 && <span>{minutes} min </span>}
      {seconds > 0 && <span>{seconds} sec</span>}
    </>
  );
}

interface CAQuizListProps {
  caType: string;
  mainCategorySlug: string;
  weeklyCaSlug: string;
}

export default function CAQuizList({
  caType,
  mainCategorySlug,
  weeklyCaSlug,
}: CAQuizListProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();

  const [isClient, setIsClient] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [active, setActive] = useState(0);

  // Use the generic hook that will select the appropriate API based on caType
  const { data, isLoading } = useCAQuizList(caType, weeklyCaSlug);

  // Set client-side state after hydration
  useEffect(() => {
    setIsClient(true);

    // Initialize tags based on authentication status
    const initialTags = isAuthenticated()
      ? ["New Quizzes", "Completed"]
      : ["New Quizzes"];
    setTags(initialTags);
  }, [isAuthenticated]);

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

  const handleQuizClick = (quizSlug: string) => {
    if (isAuthenticated()) {
      router.push(`/ca-quiz-start/${caType}/${mainCategorySlug}/${quizSlug}`);
    } else {
      toggleLoginModal();
    }
  };

  const handleCompletedQuizClick = (quizSlug: string) => {
    router.push(`/ca-quiz/${caType}/${quizSlug}`);
  };

  // Show loading state for tags during initial hydration
  if (!isClient) {
    return (
      <div className="container mx-auto">
        <div className="mb-20 mt-8">
          <p className="text-4xl font-medium mb-4">
            {getCompilationTitle()} - Quiz
          </p>
          <BreadCrumb
            path={[
              { name: "Home", path: "/" },
              { name: "Current Affairs", path: "/current-affairs" },
              {
                name: getCompilationTitle(),
                path: `/current-affairs/${caType}/${mainCategorySlug}`,
              },
              {
                name: `${weeklyCaSlug || "All Topics"}`,
                path: `/current-affairs/${caType}/${mainCategorySlug}/quiz-list/${weeklyCaSlug}`,
              },
            ]}
          />

          <div className="mt-10">
            {/* Skeleton for tags */}
            <div className="flex gap-4 flex-wrap">
              {Array.from({ length: 2 }).map((_, index) => (
                <Skeleton key={index} className="w-36 h-12 rounded-full" />
              ))}
            </div>
            {/* Skeleton for quiz items */}
            <div className="flex flex-col gap-4 mt-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="border-[1px] rounded-xl border-[#0000001a] p-4"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div>
                        <Skeleton className="w-14 h-14 sm:w-20 sm:h-20 rounded-full" />
                      </div>
                      <div className="w-full">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <div className="flex gap-2">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-4 w-20" />
                        </div>
                        <Skeleton className="h-4 w-1/2 mt-2" />
                      </div>
                    </div>
                    <Skeleton className="w-10 h-10 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="mb-20 mt-8">
        <p className="text-4xl font-medium mb-4">
          {getCompilationTitle()} - Quiz
        </p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Current Affairs", path: "/current-affairs" },
            {
              name: getCompilationTitle(),
              path: `/current-affairs/${caType}/${mainCategorySlug}`,
            },
            {
              name: `${weeklyCaSlug || "All Topics"}`,
              path: `/current-affairs/${caType}/${mainCategorySlug}/quiz-list/${weeklyCaSlug}`,
            },
          ]}
        />

        <div className="mt-10">
          <div className="flex gap-4 flex-wrap">
            {tags?.map((tag, index) => (
              <button
                key={index}
                type="button"
                className={`${
                  index === active
                    ? "bg-primary text-white"
                    : "bg-[#EFEFF2] text-black"
                } rounded-full px-6 py-3 text-xs font-normal cursor-pointer w-36 text-center transition-colors`}
                onClick={() => setActive(index)}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-4 mt-4">
            {isLoading ? (
              // Skeleton Loading for New Quizzes
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="border-[1px] rounded-xl border-[#0000001a] p-4"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div>
                        <Skeleton className="w-14 h-14 sm:w-20 sm:h-20 rounded-full" />
                      </div>
                      <div className="w-full">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <div className="flex gap-2">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-4 w-20" />
                        </div>
                        <Skeleton className="h-4 w-1/2 mt-2" />
                      </div>
                    </div>
                    <Skeleton className="w-10 h-10 rounded-full" />
                  </div>
                </div>
              ))
            ) : active === 0 ? (
              // New Quizzes
              data?.new_quizes?.length > 0 ? (
                data.new_quizes.map((quiz: CAQuiz, index: number) => (
                  <div
                    key={index}
                    onClick={() => handleQuizClick(quiz?.slug)}
                    className="border-[1px] rounded-xl border-[#0000001a] p-4 cursor-pointer hover:border-primary/30 transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex gap-4">
                        <div className="w-14 sm:w-20">
                          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden">
                            <img
                              src={quiz?.thumbail_image}
                              alt={quiz?.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="w-full">
                          <p className="text-lg font-medium">{quiz?.name}</p>
                          <div className="flex mt-1 gap-1 md:gap-2 items-center">
                            <div className="flex gap-1 items-center text-[#99005E] whitespace-nowrap">
                              <GoQuestion className="w-3 md:w-4" />
                              <span className="text-xs md:text-sm">
                                {quiz?.total_questions} Questions
                              </span>
                            </div>
                            <GoDotFill className="text-[#BFBFBF]" />
                            <div className="flex gap-1 items-center text-[#476EB1]">
                              <IoMdTime className="text-[1.06rem] w-3 md:w-4" />
                              <span className="text-xs md:text-sm flex items-center gap-1">
                                {formatTime(quiz?.average_time)}
                              </span>
                            </div>
                          </div>
                          <p className="text-[#8C8C8C] text-xs mt-1">
                            {quiz?.start_date} at {quiz?.start_time}
                          </p>
                        </div>
                      </div>
                      <div className="w-10">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary hover:scale-105 transition-transform">
                          <FaPlay className="text-white ml-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-20 flex flex-col items-center justify-center gap-10">
                  <div className="w-60 md:w-80">
                    <img
                      src="/assets/nodata/no-data-1.webp"
                      alt="No Data"
                      className="w-full h-full"
                    />
                  </div>
                  No new quizzes available.
                </div>
              )
            ) : isAuthenticated() && active === 1 ? (
              // Completed Quizzes
              data?.completed_quizes?.length > 0 ? (
                data.completed_quizes.map(
                  (quiz: CompletedCAQuiz, index: number) => (
                    <div
                      key={index}
                      onClick={() => handleCompletedQuizClick(quiz?.slug)}
                      className="border-[1px] rounded-xl border-[#0000001a] p-4 cursor-pointer hover:border-primary/30 transition-all"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex gap-4">
                          <div className="w-14 sm:w-20">
                            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden">
                              <img
                                src={quiz?.thumbnail_image}
                                alt={quiz?.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                          <div className="w-full flex flex-col gap-1">
                            <p className="text-lg font-medium">{quiz?.name}</p>
                            <p className="text-[#8C8C8C] text-xs">
                              {quiz?.created_at}
                            </p>
                            <div className="flex items-center gap-3">
                              <p className="text-xs md:text-base font-medium flex items-center gap-1">
                                <IoCheckmarkCircle className="text-green-600 text-base md:text-lg" />
                                {quiz?.mark_scored}/{quiz?.total_marks} Marks
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="w-10">
                          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-opal border-2 border-primary/40 hover:scale-105 transition-transform">
                            <IoAnalyticsSharp className="text-primary" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )
              ) : (
                <div className="text-center text-gray-500 py-20 flex flex-col items-center justify-center gap-10">
                  <div className="w-60 md:w-80">
                    <img
                      src="/assets/nodata/no-data-1.webp"
                      alt="No Data"
                      className="w-full h-full"
                    />
                  </div>
                  No completed quizzes available.
                </div>
              )
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
