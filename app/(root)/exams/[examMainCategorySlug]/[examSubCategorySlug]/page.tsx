import ExamDetails from "../../ExamDetails";

interface PageProps {
  params: {
    examMainCategorySlug: string;
    examSubCategorySlug: string;
  };
}

export default function ExamSubCategoryContainer({ params }: PageProps) {
  return <ExamDetails />;
}