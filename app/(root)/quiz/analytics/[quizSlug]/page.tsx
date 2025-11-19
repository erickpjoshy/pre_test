import React from "react";
import QuizAnalytics from "../../QuizAnalytics";

interface PageProps {
  params: { quizSlug: string | string[] | undefined };
}

export default function QuizAnalyticsContainer({ params }: PageProps) {
  const { quizSlug } = params;
  return (
    <div>
      <QuizAnalytics quizSlug={quizSlug as string} />
    </div>
  );
}
