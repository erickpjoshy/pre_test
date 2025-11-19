import QuizCtegories from '../page';

interface PageProps {
  params: {
    mainCategorySlug: string;
  };
}

export default function ExamMainCategoryContainer({ params }: PageProps) {
  return <QuizCtegories />;
}
