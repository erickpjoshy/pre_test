import CaQuizStartPage from "@/app/(root)/(current-affairs)/ca-quiz/CaQuizStartPage";
import React from "react";

export default async function QuizStartPage({
  params,
}: {
  params: { caType: string; mainCategorySlug: string; weeklyCaSlug: string };
}) {
  const { caType, mainCategorySlug, weeklyCaSlug } = await params;
  return (
    <div>
      <CaQuizStartPage caType={caType} mainCategorySlug={mainCategorySlug} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
