"use client";
import FloatCard from "@/components/shared/FloatCard";
import SparkleButton from "@/components/shared/SparkleButton";
import StudentsCountPill from "@/components/shared/StudentsCountPill";
import { GraduateIcon, OpenBookIcon } from "@/public/assets/SvgIcons";
import { useRouter } from "next/navigation";
import { PiArrowRightBold } from "react-icons/pi";

export default function Hero() {
  const router = useRouter();
  const studentsData = [
    {
      id: "1",
      imageUrl: "/assets/home/students/s1.webp",
      altText: "Student 1",
      fallbackText: "A",
    },
    {
      id: "2",
      imageUrl: "/assets/home/students/s2.webp",
      altText: "Student 2",
      fallbackText: "B",
    },
    {
      id: "3",
      imageUrl: "/assets/home/students/s3.webp",
      altText: "Student 3",
      fallbackText: "C",
    },
  ];

  return (
    <div className="relative w-full h-full md:h-[87dvh]">
      <div className="grid grid-cols-1 md:grid-cols-3 h-full">
        {/* Left column */}
        <div className="col-span-1 md:col-span-2 bg-white md:relative">
          <div className="absolute inset-0">
            <img
              src="/assets/home/grid_bg.webp"
              alt=""
              className="absolute bottom-0 left-0"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-6 max-w-2xl mx-4 md:mx-20 h-full justify-center">
            <SparkleButton text="Your Path to Success" border={false} />
            <div className="flex flex-col gap-2">
              <p className="text-3xl md:text-5xl font-bold leading-[2.5rem] md:leading-[4.2rem]">
                Ace IAS and Competitive Exams with{" "}
                <span className="text-primary">Confidence</span>
              </p>
              <h1 className="text-gray-500 text-sm leading-[1.7rem]">
                Comprehensive courses, live mentorship, and proven strategies
                designed to help you achieve your dream rank comprehensive
                courses, live mentorship, and proven strategies designed to
                help.
              </h1>
            </div>
            <button
              className="w-fit bg-primary text-white text-sm py-3 px-4 rounded-xl flex items-center gap-2 cursor-pointer hover:bg-primary/90 transition duration-300 ease-in-out"
              onClick={() => {
                router.push("/all-courses");
              }}
            >
              Explore Our Courses <PiArrowRightBold className="text-lg" />
            </button>
            <StudentsCountPill students={studentsData} studentCount="4K" />
          </div>
        </div>

        {/* Right column - Simplified structure */}
        <div className="col-span-1 bg-white h-full md:block hidden">
          <div className="h-full grid grid-cols-2 md:grid-cols-7">
            <div className="col-span-1 h-full bg-white"></div>
            <div className="col-span-1 md:col-span-6 h-full relative">
              <img
                src="/assets/home/pattern_bg.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Hero boy image - contained within parent */}
          <div className="absolute bottom-0 right-0 md:h-[95%] w-1/2 md:w-1/3">
            <img
              src="/assets/home/hero_boy2.webp"
              alt="Hero Boy"
              className="w-full h-full object-contain object-bottom -translate-x-1/2 md:-translate-x-48"
            />
          </div>

          {/* Float Cards - Using percentage-based positioning */}
          <div className="absolute right-[29%] bottom-0 md:top-[65%] transform -translate-x-1/2 z-10">
            <FloatCard
              icon={<OpenBookIcon />}
              count="23"
              text="Qualified Instructors"
            />
          </div>

          <div className="absolute right-[12%] bottom-0 md:top-[40%] z-10">
            <FloatCard
              icon={<GraduateIcon />}
              count="45"
              text="Study Courses"
            />
          </div>
        </div>
      </div>

      {/* Right column mobile - Simplified structure */}
      <div className="col-span-1 bg-white h-full block md:hidden mt-6">
        <div className="h-full grid grid-cols-2 md:grid-cols-7">
          <div className="col-span-1 h-full bg-white"></div>
          <div className="col-span-1 md:col-span-6 h-full relative">
            <img
              src="/assets/home/pattern_bg.webp"
              alt=""
              className="inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hero boy image - contained within parent */}
        <div className="absolute bottom-0 right-0 h-[41%] md:h-[95%] w-full flex justify-end overflow-hidden">
          <div className="w-[55.5%] md:w-1/3 translate-x-4">
            <img
              src="/assets/home/hero_boy2.webp"
              alt="Hero Boy"
              className="w-full h-full object-contain object-bottom -translate-x-1/2 md:-translate-x-44"
            />
          </div>
        </div>

        {/* Float Cards - Using percentage-based positioning */}
        <div className="absolute left-[25%] md:right-[29%] bottom-[10%] md:top-[65%] transform -translate-x-1/2 z-10">
          <FloatCard
            icon={<OpenBookIcon />}
            count="23"
            text="Qualified Instructors"
          />
        </div>

        <div className="absolute right-[12%] bottom-[22%] md:top-[40%] z-10">
          <FloatCard icon={<GraduateIcon />} count="45" text="Study Courses" />
        </div>
      </div>
    </div>
  );
}
