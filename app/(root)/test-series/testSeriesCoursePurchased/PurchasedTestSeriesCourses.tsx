"use client";
import { AppStoreIcon, PlayStoreIcon } from "@/public/assets/SvgIcons";
import CoursePurchasedCard from "@/components/shared/CoursePurchasedCard";
import StudentsCountRoundedRectangle from "@/components/shared/StudentsCountRoundedRectangle";
import { Skeleton } from "@/components/ui/skeleton";
import { usePurchasedExamDetailsNew } from "@/services/api";
import { PiArrowRightBold } from "react-icons/pi";
import { useRouter, useSearchParams } from "next/navigation";

interface CourseData {
  slug: string;
  purchased_date?: string;
  name: string;
  sale_price: number;
  mode?: string;
  main_category_name: string;
  thumbnail_image: string;
  average_rating: number;
  start_date: string;
  end_date: string;
  language: [{ name: string }];
  mrp: number;
}

export default function PurchasedTestSeriesCourses() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const razorpay_orderId = searchParams.get("razorpay_orderId");
  const orderId = searchParams.get("orderId");
  const {
    data: coursesData,
    isLoading,
    isError,
  } = usePurchasedExamDetailsNew(razorpay_orderId || null, orderId || null);
  const courseData: CourseData = coursesData?.data || {};

  const studentsData = [
    {
      id: "1",
      imageUrl: "https://github.com/shadcn.webp",
      altText: "Student 1",
      fallbackText: "A",
    },
    {
      id: "2",
      imageUrl: "https://github.com/shadcn.webp",
      altText: "Student 2",
      fallbackText: "B",
    },
    {
      id: "3",
      imageUrl: "https://github.com/shadcn.webp",
      altText: "Student 3",
      fallbackText: "C",
    },
  ];

  if (isError) return <div>Error loading course details.</div>;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4">
        <div className="mt-4 mb-10">
          <Skeleton className="h-8 w-3/4 mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 md:mt-4">
            <div className="col-span-1 flex flex-col items-left">
              {/* Course Card Skeleton */}
              <div className="rounded-xl border border-border p-4 flex flex-col">
                <Skeleton className="h-40 w-full rounded-xl mb-4" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-4" />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-24 rounded-full" />
                </div>
              </div>

              {/* App Store Icons */}
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 mt-4 md:mt-8 md:opacity-100 opacity-0">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
              </div>

              {/* Course Info Rows */}
              <div className="flex flex-col gap-3 md:mt-8 -mt-20">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="grid grid-cols-5">
                    <Skeleton className="h-4 w-full col-span-2" />
                    <div className="col-span-1 flex justify-center md:justify-start">
                      <Skeleton className="h-4 w-4" />
                    </div>
                    <Skeleton className="h-4 w-full col-span-2" />
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-8">
                <Skeleton className="h-10 w-32 rounded-xl" />
                <Skeleton className="h-10 w-32 rounded-xl" />
              </div>
            </div>

            {/* Right Side - Phone Image */}
            <div className="col-span-1 flex items-center justify-center">
              <div className="flex justify-center md:w-[85%] relative">
                <Skeleton className="w-full h-96 rounded-xl" />
                <div className="absolute bottom-8 md:bottom-20 left-3 md:left-12">
                  <Skeleton className="w-32 h-12 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <div className="mt-4 mb-10">
        <p className="text-lg md:text-3xl font-semibold">
          Explore Our Exam Anywhere with the Mobile App
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 md:mt-4">
          <div className="col-span-1 flex flex-col items-left">
            {courseData && (
              <CoursePurchasedCard
                item={courseData}
                detailPath={`/test-series/details/${courseData.slug}`}
              />
            )}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 mt-4 md:mt-8 md:opacity-100 opacity-0">
              <a
                href="https://apps.apple.com/in/app/preamble-education/id6743734389"
                target="_blank"
                className="flex items-center cursor-pointer"
              >
                <AppStoreIcon />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.preamble.learning"
                target="_blank"
                className="flex items-center cursor-pointer"
              >
                <PlayStoreIcon />
              </a>
            </div>
            <div className="flex flex-col gap-3 md:mt-8 -mt-20">
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Purchased date</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">
                  {courseData.purchased_date || "N/A"}
                </p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Course name</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">{courseData.name || "N/A"}</p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Amount Paid</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">₹ {courseData.sale_price || "0"}</p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">
                  Mode of Payment
                </p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">{courseData.mode || "N/A"}</p>
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  router.push("/");
                }}
                className="w-fit border border-primary text-primary bg-white text-sm py-3 px-4 rounded-xl flex items-center gap-2 hover:shadow-lg"
              >
                Back to Home <PiArrowRightBold className="text-lg" />
              </button>
              <button
                onClick={() => {
                  router.push("/profile/myexams");
                }}
                className="w-fit bg-primary text-white text-sm py-3 px-4 rounded-xl flex items-center gap-2 hover:shadow-lg"
              >
                My Exams <PiArrowRightBold className="text-lg" />
              </button>
            </div>
          </div>
          <div className="col-span-1 flex items-center justify-center">
            <div className="flex justify-center md:w-[85%] relative">
              <img
                src="/assets/course/phones2.webp"
                alt="Mobile App Preview"
                className="w-full"
              />
              <div className="absolute bottom-8 md:bottom-20 left-3 md:left-12">
                <StudentsCountRoundedRectangle
                  students={studentsData}
                  studentCount="4K"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
