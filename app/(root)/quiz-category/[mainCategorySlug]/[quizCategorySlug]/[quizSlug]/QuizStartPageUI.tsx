// app/(root)/quiz-category/[mainCategorySlug]/[quizCategorySlug]/[quizSlug]/QuizStartPageUI.tsx
"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useQuizQuestions } from "@/services/api";
import BreadCrumb from "@/components/shared/BreadCrumb";
import QuizInstructions from "@/app/(root)/quiz/QuizInstructions";
import QuizLayout from "@/app/(root)/quiz/QuizLayout";

export default function QuizStartPageUI() {
  const { mainCategorySlug, quizCategorySlug, quizSlug } = useParams() as {
    mainCategorySlug: string;
    quizCategorySlug: string;
    quizSlug: string;
  };

  /* 1.  local flag – guaranteed fresh per mount  */
  const [hasStarted, setHasStarted] = useState(false);

  /* 2.  data  */
  const queryClient = useQueryClient();
  const { data: QuizData, isSuccess } = useQuizQuestions(quizSlug);

  if (isSuccess) queryClient.invalidateQueries({ queryKey: ["quizList"] });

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

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Daily quiz</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Daily Quiz", path: "/quiz-category" },
          {
            name: mainCategorySlug,
            path: `/quiz-category/${mainCategorySlug}`,
          },
          {
            name: quizCategorySlug,
            path: `/quiz-category/${mainCategorySlug}/${quizCategorySlug}`,
          },
          {
            name: quizSlug,
            path: `/quiz-category/${mainCategorySlug}/${quizCategorySlug}/${quizSlug}`,
          },
        ]}
      />

      {!hasStarted ? (
        <QuizInstructions
          onGetStarted={() => setHasStarted(true)}
          instructionData={instructionData}
        />
      ) : (
        <QuizLayout quizData={QuizData} />
      )}
    </div>
  );
}
