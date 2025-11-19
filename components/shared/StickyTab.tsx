"use client";
import React from "react";

import {
  CategoryCardAffairSmallIcon,
  CategoryCardBuyOnlineSmallIcon,
  CategoryCardExamSmallIcon,
  CategoryCardOnlinePrgmsSmallIcon,
  CategoryCardQuizSmallIcon,
  CategoryCardReadingSmallIcon,
  CategoryCardResourseSmallIcon,
  CategoryCardSchoolSmallIcon,
  CategoryCardTestSeriesSmallIcon,
  CategoryQuickLinksSmallIcon,
} from "@/public/assets/SvgIcons";
import { Fade, Slide } from "react-awesome-reveal";
import { useRouter } from "next/navigation";

// Define interface for icon components
interface IconComponent {
  Icon: React.ComponentType;
  label: string;
  route: string;
}

// Updated icon components with routes
const iconComponents: IconComponent[] = [
  {
    Icon: CategoryCardExamSmallIcon,
    label: "Exams",
    route: "/exams",
  },
  {
    Icon: CategoryCardQuizSmallIcon,
    label: "Quizzes",
    route: "/quiz-category",
  },
  {
    Icon: CategoryCardSchoolSmallIcon,
    label: "School Corner",
    route: "/exams/school-corner",
  },
  {
    Icon: CategoryCardAffairSmallIcon,
    label: "Current Affairs",
    route: "/current-affairs",
  },
  {
    Icon: CategoryCardOnlinePrgmsSmallIcon,
    label: "Online Programs",
    route: "/all-courses",
  },
  {
    Icon: CategoryCardTestSeriesSmallIcon,
    label: "Exam Series",
    route: "/test-series",
  },
  {
    Icon: CategoryCardResourseSmallIcon,
    label: "Resources",
    route: "/resources",
  },
  {
    Icon: CategoryCardBuyOnlineSmallIcon,
    label: "Buy Online",
    route: "/product-shop",
  },
  {
    Icon: CategoryCardReadingSmallIcon,
    label: "Reading Room",
    route: "/reading-room",
  },
  {
    Icon: CategoryQuickLinksSmallIcon,
    label: "Quick links",
    route: "/quick-links",
  },
];

export default function StickyTab() {
  const router = useRouter();

  const handleNavigation = (route: string) => {
    router.push(route);
  };

  return (
    <div className="fixed top-0 mt-14 sm:mt-[6.5rem] h-full z-20">
      <div
        className="flex gap-1 flex-col bg-white h-full rounded-tr-xl items-center w-fit"
        style={{ boxShadow: "4px 0px 25px 0px rgba(0, 0, 0, 0.08)" }}
      >
        {iconComponents.map(({ Icon, label, route }, index) => (
          <div
            key={index}
            className="group relative cursor-pointer"
            onClick={() => handleNavigation(route)}
          >
            <div className="flex items-center justify-center gap-4 text-primary/40 py-4 px-6 hover:bg-primary hover:text-white transition-all duration-300 ease-in-out">
              <Icon />
            </div>
            <div className="top-0 absolute w-52 hidden group-hover:flex items-center gap-4 text-primary/40 py-4 px-6 hover:bg-primary hover:text-white transition-all duration-300 ease-in-out rounded-r-xl">
              <Slide direction="left" triggerOnce duration={300}>
                <Fade duration={300}>
                  <div className="flex items-center gap-4">
                    <Icon />
                    <p className="whitespace-nowrap">{label}</p>
                  </div>
                </Fade>
              </Slide>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
