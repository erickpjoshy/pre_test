import QuizCompletedResult from "../QuizCompletedResult";

interface PageProps {
  params: { quizSlug: string | string[] | undefined };
}

export default async function QuizResultContainer({ params }: PageProps) {
  const { quizSlug } = await params;

  return (
    <div>
      <QuizCompletedResult quizSlug={quizSlug as string} />
    </div>
  );
}
