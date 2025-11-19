"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import CaQuizInstructions from "./CaQuizInstructions";
import CaQuizLayout from "./CaQuizLayout";
import { useStateStore } from "@/stores/stateStore";
import { useCaQuizQuestions } from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export default function CaQuizStartPage({
  caType,
  mainCategorySlug,
  weeklyCaSlug,
}: {
  caType: string;
  mainCategorySlug: string;
  weeklyCaSlug: string;
}) {
  // Initialize query client
  const queryClient = useQueryClient();

  // Get quiz questions data with the appropriate CA type
  const { data: QuizData, isSuccess } = useCaQuizQuestions(
    weeklyCaSlug || "",
    caType
  );

  // Use Zustand store
  const { isQuizStarted, startQuiz } = useStateStore();

  // Effect to refetch quizList when quiz questions are successfully fetched
  useEffect(() => {
    if (isSuccess && QuizData) {
      // Determine the correct query key based on CA type
      const queryKey = caType ? [`${caType}-quiz-list`] : ["quizList"];

      // Invalidate and refetch the appropriate quiz list query
      queryClient.invalidateQueries({ queryKey });
    }
  }, [isSuccess, QuizData, queryClient, caType]);

  // Extract only necessary data
  const instructionData = QuizData
    ? {
        instructions: QuizData.instructions,
        start_date: QuizData.start_date,
        start_time: QuizData.start_time,
        average_time: QuizData.average_time,
        total_questions: QuizData.total_questions,
        total_marks: QuizData.total_marks,
      }
    : {
        instructions: "",
        start_date: "",
        start_time: "",
        average_time: "",
        total_questions: 0,
        total_marks: 0,
      };

  // Get appropriate title based on CA type
  const getQuizTitle = () => {
    switch (caType) {
      case "weekly-ca":
        return "Weekly CA Quiz";
      case "monthly-ca":
        return "Monthly CA Quiz";
      case "monthly-ca-mcq":
        return "Monthly CA MCQ Quiz";
      case "weekly-quiz":
        return "Weekly Quiz";
      case "daily-news-quiz":
        return "Daily News Quiz";
      case "daily-news":
        return "Daily News";
      default:
        return "Daily Quiz";
    }
  };

  // Determine the appropriate base path for breadcrumb
  // const getBasePath = () => {
  //   if (caType?.includes("ca")) {
  //     return "/current-affairs";
  //   }
  //   return "/quiz-category";
  // };

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">{getQuizTitle()}</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Current Affairs", path: "/current-affairs" },
          {
            name: getQuizTitle(),
            path: `/current-affairs/${caType}/${mainCategorySlug}`,
          },
          {
            name: `${weeklyCaSlug || "All Topics"}`,
            path: `/current-affairs/${caType}/${mainCategorySlug}/quiz-list/${weeklyCaSlug}`,
          },
        ]}
      />
      {!isQuizStarted ? (
        <CaQuizInstructions
          onGetStarted={startQuiz}
          instructionData={instructionData}
        />
      ) : (
        <CaQuizLayout quizData={QuizData} caType={caType} />
      )}
    </div>
  );
}
