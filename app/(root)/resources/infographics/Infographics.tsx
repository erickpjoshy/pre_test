"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import InfographicsCategory from "../ResourcesCategory";
import { useCategories, useInfographicsGet } from "@/services/api";
import { useState } from "react";
import InfographicsList from "../ResourcesPrdList";
import ResoursePagination from "../ResoursePagination";

export default function Infographics() {
  const { data: categories = [] } = useCategories();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(9);

  const { data: infographicsData } = useInfographicsGet(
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

  const count = infographicsData?.count || 0;
  const totalPages = Math.ceil(count / pageSize);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
  };
  console.log(infographicsData);

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Infographics</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Resources", path: `/resources/` },
          { name: "Infographics", path: `/resources/infographics` },
        ]}
      />
      <InfographicsCategory
        categories={categories}
        handleCategoryClick={handleCategoryClick}
        activeCategory={activeCategory || "All"}
      />

      <InfographicsList Data={infographicsData?.results} />
      <ResoursePagination
        Data={infographicsData}
        page={page}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
