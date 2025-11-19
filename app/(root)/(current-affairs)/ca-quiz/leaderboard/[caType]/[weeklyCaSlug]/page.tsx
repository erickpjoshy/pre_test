import React from "react";
import CaQuizLeaderBoard from "../../../CaQuizLeaderBoard";

export default async function QuizLeaderboardPage({ params }: { params: { caType: string; weeklyCaSlug: string } }) {
  const { caType, weeklyCaSlug } = await params;
  return (
    <div>
      <CaQuizLeaderBoard caType={caType} weeklyCaSlug={weeklyCaSlug} />
    </div>
  );
}
