'use client';
import React from 'react';
import {
  useSearchParams,
  useRouter,
  usePathname,
  useParams,
} from 'next/navigation';
import { useEffect } from 'react';
import { GoDotFill, GoQuestion } from 'react-icons/go';
import { IoMdTime } from 'react-icons/io';
import { FaPlay } from 'react-icons/fa';
import PscMediaCard from '@/components/shared/PscMediaCard';
import CourseSliderCardTwo from '@/components/shared/CourseSliderCardTwo';
import { useGetFilteredCms } from '@/services/api';
import '@/styles/cms-texteditor.css';

interface BaseCategory {
  id?: number;
  maincategoryid: number;
  maincategoryname: string;
  description: string;
  slug?: string;
  name?: string;
}

interface Tag {
  name: string;
  description: string;
  quizzes?: Quiz[];
}

interface Quiz {
  id: number;
  name: string;
  total_questions: number;
  average_time: string;
  start_date: string;
  start_time: string;
  thumbail_image: string;
  slug: string;
}

interface Course {
  id: number;
  name: string;
  thumbnail_image: string;
  average_rating: number;
  formatted_start_date: string;
  formatted_end_date: string;
  mrp: number;
  sale_price: number;
  language: { name: string }[];
  slug: string;
  start_date: string;
  end_date: string;
  main_category_name: string;
  free_course: boolean;
}

interface NewsItem {
  id: number;
  title: string;
  date: string;
  time: string;
  read_field: string;
  image: string;
  video_url?: string;
  file?: string;
  slug: string;
  language_type: string;
  news_type: string;
}

interface ExamProgram {
  maincategoryid: number;
  maincategoryname: string;
  maincategoryimage: string;
  maincategory_slug: string;
  name?: string;
  url?: string;
}

interface UnifiedExamLayoutProps {
  layoutType: any;
  categories: (BaseCategory & {
    tags?: Tag[];
    quizzes?: Quiz[];
    courses?: Course[];
    banners?: string[];
    newsData?: NewsItem[];
    examprograms?: ExamProgram[];
  })[];
  maincategorytype: string;
  description?: string;
  onNavigate?: (path: string) => void;
  supportsCategories?: boolean;
  currentCategory?: string;
  onCategoryChange?: (categoryId: string) => void;
}

const UnifiedExamLayout: React.FC<UnifiedExamLayoutProps> = ({
  layoutType,
  categories,
  description,
  maincategorytype,
  onNavigate = () => {},
  supportsCategories = false,
  currentCategory = '',
  onCategoryChange = () => {},
}) => {
  const { examSubCategorySlug }: { examSubCategorySlug: string } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeTagFromUrl = searchParams.get('tag') || '';

  // Parse category ID properly
  const categoryId = currentCategory ? parseInt(currentCategory, 10) : 0;
  const validCategoryId = isNaN(categoryId) ? 0 : categoryId;

  console.log('UnifiedExamLayout Debug:', {
    examSubCategorySlug,
    currentCategory,
    validCategoryId,
    maincategorytype,
    layoutType,
  });

  const { data: filteredCms, isLoading: isCmsLoading } = useGetFilteredCms(
    examSubCategorySlug || '',
    validCategoryId,
    maincategorytype
  );

  console.log('Filtered CMS Response:', filteredCms);

  const updateUrlParams = (updates: { tag?: string }) => {
    const newParams = new URLSearchParams(searchParams.toString());

    if (updates.tag !== undefined) {
      if (updates.tag) {
        newParams.set('tag', updates.tag);
      } else {
        newParams.delete('tag');
      }
    }

    router.replace(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (categoryId: number | null) => {
    if (!supportsCategories) return;

    const categoryIdString = categoryId?.toString() || '';
    onCategoryChange(categoryIdString);

    if (layoutType === 'taggedQuizzes') {
      const newTag =
        categories.find(c => c.id === categoryId)?.tags?.[0]?.name || '';
      updateUrlParams({ tag: newTag });
    }
  };

  const handleTagChange = (tagName: string) => {
    if (!supportsCategories) return;
    updateUrlParams({ tag: tagName });
  };

  useEffect(() => {
    if (!supportsCategories || !categories?.length) return;

    if (!currentCategory && categories.length > 0) {
      const firstCategoryId = categories[0]?.id?.toString();
      if (firstCategoryId) {
        onCategoryChange(firstCategoryId);
      }
    }
  }, [categories?.length, currentCategory, supportsCategories]);

  if (isCmsLoading) {
    return (
      <div className="py-8 text-center">
        <div className="animate-pulse">Loading content...</div>
      </div>
    );
  }

  const renderContent = () => {
    switch (layoutType) {
      case 'descriptionOnly':
        return <p className="cms-texteditor">{description}</p>;

      case 'simple':
        const activeCat = categories.find(
          cat => cat.id?.toString() === currentCategory
        );
        return <p className="cms-texteditor">{activeCat?.description}</p>;

      case 'tags':
        return (
          <div>
            {categories?.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    onClick={() => handleCategoryChange(category?.id || null)}
                    className={`${
                      currentCategory === category?.id?.toString()
                        ? 'bg-primary text-white'
                        : 'bg-[#EFEFF2] text-black'
                    } rounded-full px-4 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-normal cursor-pointer`}
                  >
                    {category?.name}
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-4 flex-col mt-6 cms-texteditor">
              {filteredCms?.content_data?.content?.map(
                (content: string, index: number) => (
                  <div
                    key={index}
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                )
              )}
            </div>
          </div>
        );

      case 'taggedQuizzes':
        const activeCategory = categories.find(
          cat => cat.id?.toString() === currentCategory
        );
        const activeTagData =
          activeCategory?.tags?.find(tag => tag.name === activeTagFromUrl) ||
          activeCategory?.tags?.[0];

        return (
          <div>
            {(activeCategory?.tags?.length ?? 0) > 0 && (
              <div className="hidden sm:flex flex-wrap gap-4">
                {activeCategory?.tags?.map((tag, index) => (
                  <div
                    key={index}
                    onClick={() => handleTagChange(tag.name)}
                    className={`${
                      activeTagFromUrl === tag.name
                        ? 'bg-primary text-white'
                        : 'bg-[#EFEFF2] text-black'
                    } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                  >
                    {tag.name}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-6">
              {activeTagData?.quizzes?.map(quiz => (
                <div
                  key={quiz.id}
                  onClick={() => onNavigate(`/quiz/${quiz.slug}`)}
                  className="border-[1px] rounded-xl border-[#0000001a] p-4 cursor-pointer mb-4"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div className="w-14 sm:w-20">
                        <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden">
                          <img
                            src={quiz.thumbail_image}
                            alt={quiz.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-lg font-medium">{quiz.name}</p>
                        <div className="flex mt-1 gap-2 items-center">
                          <div className="flex gap-1 items-center text-[#99005E]">
                            <GoQuestion />
                            <span>{quiz.total_questions} Questions</span>
                          </div>
                          <GoDotFill className="text-[#BFBFBF]" />
                          <div className="flex gap-1 items-center text-[#476EB1]">
                            <IoMdTime />
                            <span>{quiz.average_time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary">
                      <FaPlay className="text-white ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'quizzes':
        return (
          <div className="mt-6">
            {categories
              .find(cat => cat.id?.toString() === currentCategory)
              ?.quizzes?.map(quiz => (
                <div
                  key={quiz.id}
                  onClick={() => onNavigate(`/quiz/${quiz.slug}`)}
                  className="border-[1px] rounded-xl border-[#0000001a] p-4 cursor-pointer mb-4"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div className="w-14 sm:w-20">
                        <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden">
                          <img
                            src={quiz.thumbail_image}
                            alt={quiz.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-lg font-medium">{quiz.name}</p>
                        <div className="flex mt-1 gap-2 items-center">
                          <div className="flex gap-1 items-center text-[#99005E]">
                            <GoQuestion />
                            <span>{quiz.total_questions} Questions</span>
                          </div>
                          <GoDotFill className="text-[#BFBFBF]" />
                          <div className="flex gap-1 items-center text-[#476EB1]">
                            <IoMdTime />
                            <span>{quiz.average_time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary">
                      <FaPlay className="text-white ml-1" />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        );

      case 'courses':
        return (
          <div>
            {categories?.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    onClick={() => handleCategoryChange(category?.id || null)}
                    className={`${
                      currentCategory === category?.id?.toString()
                        ? 'bg-primary text-white'
                        : 'bg-[#EFEFF2] text-black'
                    } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                  >
                    {category?.name}
                  </div>
                ))}
              </div>
            )}
            {filteredCms?.content_data?.[0]?.content && (
              <div className="mt-6 cms-texteditor">
                <div
                  dangerouslySetInnerHTML={{
                    __html: filteredCms?.content_data?.[0]?.content,
                  }}
                />
              </div>
            )}
            <div className="w-full relative grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6 mt-6 mb-10 course-card-container">
              {filteredCms?.content_data?.[0]?.courses?.map(
                (course: Course) => (
                  <CourseSliderCardTwo
                    key={course.id}
                    item={{
                      image: course.thumbnail_image,
                      free_course: course.free_course,
                      title: course.name,
                      category: course?.main_category_name,
                      review: course.average_rating,
                      from: course.formatted_start_date,
                      to: course.formatted_end_date,
                      price: course.mrp,
                      offerprice: course.sale_price,
                      location: 'tcr',
                      langauges:
                        course?.language?.map(
                          (lang: { name: string }) => lang.name
                        ) || [],
                      start_date: course.start_date,
                      end_date: course.end_date,
                      main_category_name: course?.main_category_name,
                    }}
                    deatilpath={`/course-details/${course.slug}`}
                  />
                )
              )}
            </div>
          </div>
        );

      case 'banners':
        return (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-40 rounded-lg overflow-hidden border relative">
                <img
                  src="/assets/exams/cms/regular-batch.webp"
                  className="w-full h-full object-cover"
                />
                <div className="absolute h-full w-full top-0 p-4 flex items-center justify-start">
                  <div className="flex flex-col gap-4 ">
                    <p className="text-xl font-semibold mt-2">Regular Batch</p>
                    <p className="text-xl font-semibold mt-2 italic">
                      Time:{' '}
                      {filteredCms?.content_data?.[0]?.regular_batch_start_time}{' '}
                      – {filteredCms?.content_data?.[0]?.regular_batch_end_time}
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-40 rounded-lg overflow-hidden border relative">
                <img
                  src="/assets/exams/cms/evening-batch.webp"
                  className="w-full h-full object-cover"
                />
                <div className="absolute h-full w-full top-0 p-4 flex items-center justify-start">
                  <div className="flex flex-col gap-4 ">
                    <p className="text-xl font-semibold mt-2">Evening Batch</p>
                    <p className="text-xl font-semibold mt-2 italic">
                      Time:{' '}
                      {filteredCms?.content_data?.[0]?.evening_batch_start_time}{' '}
                      – {filteredCms?.content_data?.[0]?.evening_batch_end_time}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {filteredCms?.content_data?.[0]?.content && (
              <div className="mt-6 cms-texteditor">
                <div
                  dangerouslySetInnerHTML={{
                    __html: filteredCms?.content_data?.[0]?.content,
                  }}
                />
              </div>
            )}
          </div>
        );

      case 'news':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {filteredCms?.content_data?.map((item: any) => (
              <PscMediaCard
                key={item.id}
                type={
                  item.update_type === 'video'
                    ? 'video'
                    : item.update_type === 'audio'
                    ? 'audio'
                    : 'pdf'
                }
                title={item.title}
                date={new Date(item.date).toLocaleDateString()}
                time={new Date(`2000-01-01T${item.time}`).toLocaleTimeString()}
                readTime={item.read_field}
                thumbnail={item.image}
                mediaUrl={item.video_url || item.file || ''}
                onShare={() =>
                  navigator.clipboard.writeText(
                    `${window.location.origin}/news/${item.slug}`
                  )
                }
                newsSlug={item.slug}
                languageType={item.language_type}
              />
            ))}
          </div>
        );

      case 'programs':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCms?.content_data?.map((program: any, index: number) => (
              <div
                key={index}
                className="rounded-xl p-4"
                style={{ boxShadow: '0px 0px 20px 0px rgba(0, 0, 0, 0.08)' }}
              >
                <div className="h-14 w-14 overflow-hidden">
                  <img
                    src="/assets/exams/subcategory/prelims.webp"
                    alt={program?.maincategoryname}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-lg font-semibold mt-4">{program?.name}</p>
                <button
                  className="bg-primary px-6 py-2 text-white rounded-xl mt-3"
                  onClick={() => window.open(program?.url, '_blank')}
                >
                  Know More
                </button>
              </div>
            ))}
          </div>
        );

      default:
        return <p>Invalid layout type</p>;
    }
  };

  if (layoutType === 'descriptionOnly') {
    return renderContent();
  }

  return (
    <div className="pb-10">
      <div className="md:col-span-6 cms-texteditor">{renderContent()}</div>
    </div>
  );
};

export default UnifiedExamLayout;
