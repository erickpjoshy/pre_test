import React from "react";
import CaQuizAnswerKey from "../../../../CaQuizAnswerKey";

export default async function QuizAnswerKeyPage({ params }: { params: { caType: string; examCaSlug: string; weeklyCaSlug: string } }) {
  const { caType, examCaSlug, weeklyCaSlug } = params;
  return (
    <div>
      <CaQuizAnswerKey caType={caType} examCaSlug={examCaSlug} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
