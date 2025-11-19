import React from "react";
import QuizLeaderBoard from "../../QuizLeaderBoard";

interface PageProps {
  params: { quizSlug: string | string[] | undefined };
}

export default function QuizLeaderBoardContainer({ params }: PageProps) {
  const { quizSlug } = params;

  return (
    <div>
      <QuizLeaderBoard  quizSlug={quizSlug as string} />
    </div>
  );
}
