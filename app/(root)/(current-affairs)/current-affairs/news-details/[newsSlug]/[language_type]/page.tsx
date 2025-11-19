import React from "react";
import DailyNewsDetails from "../../../[caType]/DailyNewsDetails";

export default function NewsDetailsPage({
  params,
}: {
  params: { newsSlug: string; language_type: string };
}) {
  return (
    <div>
      <DailyNewsDetails newsSlug={params.newsSlug} language_type={params.language_type} />
    </div>
  );
}
