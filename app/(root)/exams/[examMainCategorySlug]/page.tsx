import Exams from "../Exams";

interface PageProps {
  params: {
    examMainCategorySlug: string;
  };
}

export default function ExamMainCategoryContainer({ params }: PageProps) {
  return <Exams />;
}