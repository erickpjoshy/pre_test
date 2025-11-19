"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import InfographicsCategory from "../ResourcesCategory";
import { useCategories, useStudyThroughMapsGet } from "@/services/api";
import { useState } from "react";
import InfographicsList from "../ResourcesPrdList";
import ResoursePagination from "../ResoursePagination";

export default function StudyThroughMaps() {
  const { data: categories = [] } = useCategories();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(9);

  const { data: studyThroughMapsData } = useStudyThroughMapsGet(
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

  const count = studyThroughMapsData?.count || 0;
  const totalPages = Math.ceil(count / pageSize);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
  };

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Study Through Maps</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Resources", path: `/resources/` },
          { name: "Study Through Maps", path: `/resources/study-through-maps` },
        ]}
      />
      <InfographicsCategory
        categories={categories}
        handleCategoryClick={handleCategoryClick}
        activeCategory={activeCategory || "All"}
      />

      <InfographicsList Data={studyThroughMapsData?.results} />
      <ResoursePagination
        Data={studyThroughMapsData}
        page={page}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
