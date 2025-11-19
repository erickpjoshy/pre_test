"use client";

import BreadCrumb from "@/components/shared/BreadCrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { useSubCategories } from "@/services/api";
import { useParams, useRouter } from "next/navigation";

export default function QuizSubCategories() {
  const router = useRouter();
  const params = useParams();
  const mainCategorySlug = params.mainCategorySlug as string;

  const { data: subcategories = [], isLoading } =
    useSubCategories(mainCategorySlug);

  return (
    <div>
      <div className="container mx-auto">
        <p className="text-4xl font-medium mb-4">Daily Quiz</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Daily Quiz", path: `/quiz-category` },
            {
              name: `${mainCategorySlug}`,
              path: `/quiz-category/${mainCategorySlug}`,
            },
          ]}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                className="rounded-xl p-4"
                key={index}
                style={{ boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.08)" }}
              >
                <Skeleton className="h-14 w-14 rounded-full" />
                <Skeleton className="h-6 w-3/4 mt-4" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-2/3 mt-2" />
                <Skeleton className="h-10 w-24 mt-3" />
              </div>
            ))}
          </div>
        ) : subcategories.length === 0 ? (
          <div className="flex justify-center items-center h-60">
            <p className="text-lg text-gray-600">No subcategories available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
            {subcategories.map((subcategory: any) => (
              <div
                className="rounded-xl p-4"
                key={subcategory?.id}
                style={{ boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.08)" }}
              >
                <div className="h-14 w-14 rounded-full overflow-hidden">
                  <img
                    src={subcategory?.image}
                    alt={subcategory?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xl font-medium mt-4">{subcategory?.name}</p>
                <p className="py-2 text-sm text-[#595959]">
                  {subcategory?.description}
                </p>
                <button
                  className="bg-primary px-6 py-2 text-white rounded-xl mt-3 hover:shadow-lg hover:bg-primary/90 cursor-pointer transition duration-300 ease-in-out"
                  onClick={() => {
                    router.push(
                      `/quiz-category/${mainCategorySlug}/${subcategory?.slug}`
                    );
                  }}
                >
                  Attempt Quiz
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
