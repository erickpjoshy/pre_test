import React from "react";
import QuizAnswerKey from "../../../QuizAnswerKey";

interface PageProps {
  params: {
    quizSlug: string | string[] | undefined;
    examSlug: string | string[] | undefined;
  };
}

export default function QuizAnswerkeyContainer({ params }: PageProps) {
  const { quizSlug, examSlug } = params;
  return (
    <div>
      <QuizAnswerKey quizSlug={quizSlug as string} examSlug={examSlug as string} />
    </div>
  );
}
