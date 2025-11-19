import React, { Suspense } from "react";
import DailyNews from "../[caType]/DailyNews";

export default function DailyNewsPage() {
  return (
    <div>
      <Suspense
        fallback={
          <div className="flex justify-center items-center">
            Loading daily news...
          </div>
        }
      >
        <DailyNews />
      </Suspense>
    </div>
  );
}
