import React from "react";
import CaQuizAnalytics from "../../../CaQuizAnalytics";

export default function QuizAnalyticsPage({ params }: { params: { caType: string; weeklyCaSlug: string } }) {
  const { caType, weeklyCaSlug } = params;
  return (
    <div>
      <CaQuizAnalytics caType={caType} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
