import CAQuizList from "../../../../CAQuizLIst";

export default async function QuizListPage({
  params,
}: {
  params: Promise<{
    caType: string;
    mainCategorySlug: string;
    weeklyCaSlug: string;
  }>;
}) {
  const { caType, mainCategorySlug, weeklyCaSlug } = await params;
  return (
    <div>
      <CAQuizList caType={caType} mainCategorySlug={mainCategorySlug} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
