"use client";
import { AppStoreIcon, PlayStoreIcon } from "@/public/assets/SvgIcons";
import CoursePurchasedCard from "@/components/shared/CoursePurchasedCard";
import StudentsCountRoundedRectangle from "@/components/shared/StudentsCountRoundedRectangle";
import { useCourseDetailsAfterPurchase } from "@/services/api";
import { PiArrowRightBold } from "react-icons/pi";
import { useRouter } from "next/navigation";

export default function PurchasedCourses({
  razorpay_orderId,
  orderid,
}: {
  razorpay_orderId: string;
  orderid: string;
}) {
  const router = useRouter();
  const { data: purchasedCourseData } = useCourseDetailsAfterPurchase(
    razorpay_orderId || null,
    orderid || null
  );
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

  return (
    <div className="container mx-auto">
      <div className="mt-4 mb-10">
        <p className="text-lg md:text-3xl font-semibold">
          Explore Our Exam Anywhere with the Mobile App
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 md:mt-4">
          <div className="col-span-1 flex flex-col items-left">
            {purchasedCourseData && (
              <CoursePurchasedCard
                item={purchasedCourseData}
                detailPath={`/course-details/${purchasedCourseData.slug}`}
              />
            )}
            <div className="flex md:flex-row flex-col items-center justify-center md:justify-start">
              <div className="flex gap-4 mt-4 md:mt-8 opacity-0 md:opacity-100">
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
                  className="flex items-center cursor-pointer "
                >
                  <PlayStoreIcon />
                </a>
              </div>
              {/* Icons for mobile (always visible on mobile) */}
              <div className="flex gap-4 -mt-8 sm:mt-6 opacity-100 md:opacity-0">
                <a
                  href="https://apps.apple.com/in/app/preamble-education/id6743734389"
                  target="_blank"
                  className="flex items-center w-32 cursor-pointer"
                >
                  <AppStoreIcon />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.preamble.learning"
                  target="_blank"
                  className="flex items-center w-32 cursor-pointer"
                >
                  <PlayStoreIcon />
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-8">
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Purchased date</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">
                  {purchasedCourseData?.created_date}
                </p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Course name</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">{purchasedCourseData?.name}</p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">Amount Paid</p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">
                  ₹ {purchasedCourseData?.order_amount}
                </p>
              </div>
              <div className="grid grid-cols-5">
                <p className="text-secondary_text col-span-2">
                  Mode of Payment
                </p>
                <p className="col-span-1 text-center md:text-left">:</p>
                <p className="col-span-2">Online</p>
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                className="w-fit border border-primary text-primary bg-white text-sm py-3 px-4 rounded-xl flex items-center gap-2 hover:shadow-lg cursor-pointer"
                onClick={() => {
                  router.push("/");
                }}
              >
                Back to Home <PiArrowRightBold className="text-lg" />
              </button>
              <button
                className="w-fit bg-primary text-white text-sm py-3 px-4 rounded-xl flex items-center gap-2 hover:shadow-lg cursor-pointer"
                onClick={() => {
                  router.push("/profile/mycourses");
                }}
              >
                My courses <PiArrowRightBold className="text-lg" />
              </button>
            </div>
          </div>
          <div className="col-span-1 flex items-center justify-center">
            <div className="flex justify-center md:w-[85%] relative">
              <img
                src={"/assets/course/phones2.webp"}
                alt=""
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
