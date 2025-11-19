'use client';
import { useState } from 'react';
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
  ExploreIcon,
} from '@/public/assets/SvgIcons';
// import { Fade, Slide } from "react-awesome-reveal";
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { useRouter } from 'next/navigation';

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
    label: 'Exams',
    route: '/exams',
  },
  {
    Icon: CategoryCardQuizSmallIcon,
    label: 'Quizzes',
    route: '/quiz-category',
  },
  {
    Icon: CategoryCardSchoolSmallIcon,
    label: 'School Corner',
    route: '/exams/school-corner',
  },
  {
    Icon: CategoryCardAffairSmallIcon,
    label: 'Current Affairs',
    route: '/current-affairs',
  },
  {
    Icon: CategoryCardOnlinePrgmsSmallIcon,
    label: 'Online Programs',
    route: '/all-courses',
  },
  {
    Icon: CategoryCardTestSeriesSmallIcon,
    label: 'Exam Series',
    route: '/test-series',
  },
  {
    Icon: CategoryCardResourseSmallIcon,
    label: 'Resources',
    route: '/resources',
  },
  {
    Icon: CategoryCardBuyOnlineSmallIcon,
    label: 'Buy Online',
    route: '/product-shop',
  },
  {
    Icon: CategoryCardReadingSmallIcon,
    label: 'Reading Room',
    route: '/reading-room',
  },
  {
    Icon: CategoryQuickLinksSmallIcon,
    label: 'Quick links',
    route: '/quick-links',
  },
];

export default function StickyTabMobile() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-60 mt-14 sm:mt-[6.5rem] z-20 -end-10 text-white bg-primary rounded-t-xl px-4 py-1 -rotate-90 cursor-pointer flex gap-2 items-center"
      >
        Explore
        <ExploreIcon />
      </button>
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent className="h-[55dvh]">
          <div className="grid grid-cols-2 gap-x-2 gap-y-4 overflow-scroll mt-4 px-4">
            {iconComponents.map(({ Icon, label, route }, index) => (
              <div
                key={index}
                className={`py-3 group rounded-xl  w-full flex  items-center  gap-2 cursor-pointer p-2  bg-secondary hover:bg-primary/80 hover:text-white`}
                onClick={() => {
                  router.push(route);
                  setIsOpen(false);
                }}
              >
                <div className="text-[#00B5AD] group-hover:text-white">
                  <Icon />
                </div>
                <div
                  className={` text-black group-hover:text-white text-xs text-center`}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
