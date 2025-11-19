'use client';
import { useEffect, useState } from 'react';
import {
  CategoryCardAffairIcon,
  CategoryCardAffairSmallIcon,
  CategoryCardBuyOnlineIcon,
  CategoryCardBuyOnlineSmallIcon,
  CategoryCardExamIcon,
  CategoryCardExamSmallIcon,
  CategoryCardOnlinePrgmsIcon,
  CategoryCardOnlinePrgmsSmallIcon,
  CategoryCardQuizIcon,
  CategoryCardQuizSmallIcon,
  CategoryCardReadingIcon,
  CategoryCardReadingSmallIcon,
  CategoryCardResourseIcon,
  CategoryCardResourseSmallIcon,
  CategoryCardSchoolIcon,
  CategoryCardSchoolSmallIcon,
  CategoryCardTestSeriesIcon,
  CategoryCardTestSeriesSmallIcon,
  CategoryQuickLinksIcon,
  CategoryQuickLinksSmallIcon,
} from '@/public/assets/SvgIcons';
import CategoryCard from '@/components/shared/CategoryCard';
import CateogryHoverCard from '@/components/shared/CateogryHoverCard';
import SparkleButton from '@/components/shared/SparkleButton';
import ResoursesHoverCard from '@/components/shared/ResoursesHoverCard';
import { useCmsCategories } from '@/services/api';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';
import QuizCateogryHoverCard from '@/components/shared/QuizCateogryHoverCard';

// Define the type for the selected card
type SelectedCard =
  | 'Exams'
  | 'School Corner'
  | 'Quizzes'
  | 'Current Affairs'
  | 'Online Programs'
  | 'Test Series'
  | 'Resources'
  | 'Buy Online'
  | 'Reading Room'
  | 'Quick links'
  | null;

// Mark this component as a Server Component
export default function DiscoverLearning() {
  const router = useRouter();
  const logout = useAuthStore(state => state.logout);
  const [selectedCard, setSelectedCard] = useState<SelectedCard>(null);
  const [hoveredCard, setHoveredCard] = useState<SelectedCard>(null); // Track hovered card
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const { data: categoriesData, isError, error } = useCmsCategories();

  useEffect(() => {
    if (isError) {
      const axiosError = error as AxiosError;
      const errorData = axiosError.response?.data as { code?: string };

      if (errorData?.code === 'user_not_found') {
        logout();
        router.push('/');
      }
    }
  }, [isError, error, logout, router.push]);

  useEffect(() => {
    // Check if the device supports touch events
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);
  const handleCardClick = (title: SelectedCard, path: string) => {
    setSelectedCard(title === selectedCard ? null : title);
    if (path && path !== '#') {
      router.push(path);
    }
  };

  const handleCardHover = (title: SelectedCard) => {
    setHoveredCard(title);
  };

  const handleCardLeave = () => {
    setHoveredCard(null);
  };

  // Define card data
  const cardData = [
    {
      Icon: <CategoryCardExamIcon />,
      IconSmall: <CategoryCardExamSmallIcon />,
      title: 'Exams',
      path: '/exams',
    },
    {
      Icon: <CategoryCardQuizIcon />,
      IconSmall: <CategoryCardQuizSmallIcon />,
      title: 'Quizzes',
      path: '/quiz-category/',
    },
    {
      Icon: <CategoryCardSchoolIcon />,
      IconSmall: <CategoryCardSchoolSmallIcon />,
      title: 'School Corner',
      path: '/exams/school-corner',
    },
    {
      Icon: <CategoryCardAffairIcon />,
      IconSmall: <CategoryCardAffairSmallIcon />,
      title: 'Current Affairs',
      path: '/current-affairs',
    },
    {
      Icon: <CategoryCardOnlinePrgmsIcon />,
      IconSmall: <CategoryCardOnlinePrgmsSmallIcon />,
      title: 'Online Programs',
      path: '/all-courses',
    },
    {
      Icon: <CategoryCardTestSeriesIcon />,
      IconSmall: <CategoryCardTestSeriesSmallIcon />,
      title: 'Exam Series',
      path: '/test-series',
    },
    {
      Icon: <CategoryCardResourseIcon />,
      IconSmall: <CategoryCardResourseSmallIcon />,
      title: 'Resources',
      path: '/resources',
    },
    {
      Icon: <CategoryCardBuyOnlineIcon />,
      IconSmall: <CategoryCardBuyOnlineSmallIcon />,
      title: 'Buy Online',
      path: '/product-shop',
    },
    {
      Icon: <CategoryCardReadingIcon />,
      IconSmall: <CategoryCardReadingSmallIcon />,
      title: 'Reading Room',
      path: '/reading-room',
    },
    {
      Icon: <CategoryQuickLinksIcon />,
      IconSmall: <CategoryQuickLinksSmallIcon />,
      title: 'Quick links',
      path: '/quick-links',
    },
  ];

  return (
    <section className="discover-learning container mx-auto">
      {/* <div className="flex items-center flex-col">
        <SparkleButton text="Learn Your Way" border={true} />
        <p className="text-2xl sm:text-4xl font-medium mt-6">
          Discover Learning Paths
        </p>
        <p className="text-sm text-[#595959] font-normal mt-2 text-center">
          Find the courses that match your interests and goals.
        </p>
      </div> */}
      <div className="grid grid-cols-3 md:flex gap-4 md:gap-4 my-4 flex-wrap justify-center md:justify-start relative">
        {cardData.map(({ Icon, IconSmall, title, path }) => (
          <div
            key={title}
            className="relative z-20"
            onMouseEnter={
              !isTouchDevice
                ? () => handleCardHover(title as SelectedCard)
                : undefined
            }
            onMouseLeave={!isTouchDevice ? handleCardLeave : undefined}
          >
            <CategoryCard
              Icon={Icon}
              IconSmall={IconSmall}
              title={title}
              isSelected={selectedCard === title}
              onClick={() => handleCardClick(title as SelectedCard, path)} // Pass the onClick handler
            />

            {/* Conditionally render the hover card for "Exams" and "Resources" */}
            {hoveredCard === 'Exams' && hoveredCard === title && (
              <div className="absolute top-full left-1/2 -translate-x-1/4 min-w-[200%] w-max z-10">
                <CateogryHoverCard categoriesData={categoriesData} />
              </div>
            )}
            {hoveredCard === 'Quizzes' && hoveredCard === title && (
              <div className="absolute top-full left-1/2 -translate-x-1/4 min-w-[200%] w-max z-10">
                <QuizCateogryHoverCard categoriesData={categoriesData} />
              </div>
            )}
            {hoveredCard === 'Resources' && hoveredCard === title && (
              <div className="absolute top-full left-1/2 -translate-x-1/4 min-w-[200%] w-max z-10">
                <ResoursesHoverCard />
              </div>
            )}
          </div>
        ))}
        <div className="absolute h-full w-full flex items-end justify-end z-10  sm:hidden">
          <div className="h-36">
            <img
              src="/static/home/card_mob_img.png"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
