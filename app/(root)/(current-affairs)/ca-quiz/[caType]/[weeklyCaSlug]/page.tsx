import React from "react";
import CaQuizCompletedResult from "../../CaQuizCompletedResult";

export default async function QuizResultPage({ params }: { params: { caType: string; weeklyCaSlug: string } }) {
  const { caType, weeklyCaSlug } = await params;
  return (
    <div>
      <CaQuizCompletedResult caType={caType} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
