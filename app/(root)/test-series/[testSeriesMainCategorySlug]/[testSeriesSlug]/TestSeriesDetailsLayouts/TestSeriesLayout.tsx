import TestSeriesCard from "@/components/shared/TestSeriesCard";
import React, { useState } from "react";

interface CardData {
  packageName: string;
  mode: string;
  totalTests: string;
  startingDate: string;
  feeDetails: string;
  scheduleFile: string;
  slug: string;
  purchased: boolean;
  purchase_id: string;
  free_exam_series: boolean;
  order_id: string;
}

interface Tag {
  name: string;
  description: string;
  content: string;
  cards?: CardData[];
}

interface TestSeriesLayoutProps {
  tags: Tag[];
}

const TestSeriesLayout: React.FC<TestSeriesLayoutProps> = ({ tags }) => {
  const [activeTag, setActiveTag] = useState<string>(tags[0]?.name || "");

  const activeTagData = tags.find((tag) => tag.name === activeTag);

  return (
    <div className="">
      {/* Tags at the top */}
      <div className="flex flex-wrap gap-4">
        {tags.map((tag) => (
          <button
            key={tag.name}
            onClick={() => setActiveTag(tag.name)}
            className={`px-6 py-2 md:py-3 text-sm font-medium rounded-full ${
              activeTag === tag.name
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>

      {/* Content based on the selected tag */}
      <div className="mt-6">
        {activeTagData?.cards?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeTagData.cards.map((card, index) => (
              <TestSeriesCard key={index} card={card} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 my-20">
            <div className="w-40 md:w-60">
              <img
                src="/assets/nodata/no-data-1.webp"
                alt="No Data"
                className="w-full h-full"
              />
            </div>
            <p className="text-center text-gray-500 flex items-center justify-center">
              No data available
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestSeriesLayout;
