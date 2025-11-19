"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import InfographicsCategory from "../ResourcesCategory";
import { useCategories, useCurrentAffairsGet } from "@/services/api";
import { useState } from "react";
import CurrentAffairsMapsList from "../ResourcesPrdList";
import ResoursePagination from "../ResoursePagination";

export default function CurrentAffairsMaps() {
  const { data: categories = [] } = useCategories();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(9);

  const { data: currentAffairsData } = useCurrentAffairsGet(
    selectedCategoryId,
    page
  );
  const handleCategoryClick = (
    categoryName: string,
    categoryId: number | null
  ) => {
    setActiveCategory(categoryName);
    setSelectedCategoryId(categoryId ?? undefined);
    setPage(1);
  };

  const count = currentAffairsData?.count || 0;
  const totalPages = Math.ceil(count / pageSize);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
  };

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Current Affair Maps</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Resources", path: `/resources/` },
          {
            name: "Current Affair Maps",
            path: `/resources/current-affairs-maps`,
          },
        ]}
      />
      <InfographicsCategory
        categories={categories}
        handleCategoryClick={handleCategoryClick}
        activeCategory={activeCategory || "All"}
      />

      <CurrentAffairsMapsList Data={currentAffairsData?.results} />
      <ResoursePagination
        Data={currentAffairsData}
        page={page}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
