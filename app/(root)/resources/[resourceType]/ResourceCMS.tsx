'use client';
import BreadCrumb from '@/components/shared/BreadCrumb';
import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { LuArrowUpDown } from 'react-icons/lu';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import {
  useAllSubjects,
  useUpscTopics,
  useUpscContent,
  usePscTopics,
  usePscContent,
} from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type Subject = {
  id: number;
  name: string;
  psc_categories: Category[];
  upsc_categories: Category[];
};

type Category = {
  id: number;
  name: string;
};

type Topic = {
  id: string;
  title: string;
  subtopics: string[];
};

type ResourceType = 'upsc' | 'psc';

const ResourceCMS = () => {
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const [isSubjectScreen, setIsSubjectScreen] = useState(1);
  const [isUrlInitialized, setIsUrlInitialized] = useState(false);

  const params = useParams();
  const resourceType = params.resourceType as ResourceType;
  const router = useRouter();
  const searchParams = useSearchParams();
  const resourceTitle = resourceType?.toUpperCase() || 'Resource';

  // State management
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(
    null
  );
  const [selectedSubjectName, setSelectedSubjectName] = useState<string | null>(
    null
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | null>(null);

  const swiperRef = useRef<any>(null);
  const [active, setActive] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // API hooks
  const { data: subjectsResponse, isLoading: isLoadingSubjects } =
    useAllSubjects(resourceType || '');
  const subjects = subjectsResponse?.subjects || [];
  const categoriesEnabled =
    subjectsResponse?.[`${resourceType}_categories_enabled` as const] || false;

  // Memoize categories calculation
  const categories = useMemo(() => {
    if (!selectedSubjectId) return [];
    const subject = subjects.find((s: Subject) => s.id === selectedSubjectId);
    if (!subject) return [];
    return subject[`${resourceType}_categories` as const] || [];
  }, [selectedSubjectId, subjects, resourceType]);

  // Conditional API hooks - FIXED: Call all hooks unconditionally
  const shouldFetchTopics =
    selectedSubjectId !== null &&
    (categoriesEnabled ? selectedCategoryId !== null : true);

  // Call all hooks unconditionally but conditionally pass parameters
  const upscTopicsQuery = useUpscTopics(
    resourceType === 'upsc' ? selectedCategoryId ?? 0 : 0,
    resourceType === 'upsc' ? selectedSubjectId ?? 0 : 0,
    resourceType === 'upsc' ? categoriesEnabled : false
  );

  const pscTopicsQuery = usePscTopics(
    resourceType === 'psc' ? selectedCategoryId ?? 0 : 0,
    resourceType === 'psc' ? selectedSubjectId ?? 0 : 0,
    resourceType === 'psc' ? categoriesEnabled : false
  );

  const upscContentQuery = useUpscContent(
    resourceType === 'upsc' && selectedTopicId ? selectedTopicId : ''
  );

  const pscContentQuery = usePscContent(
    resourceType === 'psc' && selectedTopicId ? selectedTopicId : ''
  );

  // Conditionally use the results
  const { data: topics = [], isLoading: isLoadingTopics } =
    resourceType === 'upsc' ? upscTopicsQuery : pscTopicsQuery;

  const { data: content, isLoading: isLoadingContent } =
    resourceType === 'upsc' ? upscContentQuery : pscContentQuery;

  // Centralized URL update function - UPDATED: Use router.replace instead of router.push
  const updateURL = useCallback(
    (updates: {
      subjectId?: number | null;
      categoryId?: number | null;
      topicId?: string | null;
      subtopic?: string | null;
    }) => {
      if (isUpdating || !resourceType) return;

      setIsUpdating(true);
      const newParams = new URLSearchParams(searchParams.toString());

      if (selectedSubjectId !== null)
        newParams.set('subjectId', selectedSubjectId.toString());
      if (selectedCategoryId !== null)
        newParams.set('categoryId', selectedCategoryId.toString());
      if (selectedTopicId !== null) newParams.set('topicId', selectedTopicId);
      if (selectedSubtopic !== null)
        newParams.set('subtopic', selectedSubtopic);

      Object.entries(updates).forEach(([key, value]) => {
        if (value !== undefined) {
          if (value !== null) {
            newParams.set(key, value.toString());
          } else {
            newParams.delete(key);
          }
        }
      });

      // UPDATED: Use replace instead of push to avoid creating new history entries
      router.replace(`/resources/${resourceType}?${newParams.toString()}`, {
        scroll: false,
      });
      setTimeout(() => setIsUpdating(false), 100);
    },
    [
      resourceType,
      router,
      searchParams,
      isUpdating,
      selectedSubjectId,
      selectedCategoryId,
      selectedTopicId,
      selectedSubtopic,
    ]
  );

  // Browser back button handling - NEW: Handle popstate events
  useEffect(() => {
    const handlePopState = () => {
      // When back button is pressed, let the browser handle the navigation
      // instead of intercepting and processing parameter by parameter
      console.log('Back button pressed - allowing default behavior');
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Initialize from URL
  useEffect(() => {
    if (isUrlInitialized || !searchParams || !resourceType) return;

    const subjectIdParam = searchParams.get('subjectId');
    const categoryIdParam = searchParams.get('categoryId');
    const topicIdParam = searchParams.get('topicId');
    const subtopicParam = searchParams.get('subtopic');

    setIsUpdating(true);

    if (subjectIdParam) {
      const subjectId = parseInt(subjectIdParam, 10);
      if (!isNaN(subjectId)) {
        setSelectedSubjectId(subjectId);
        const subject = subjects.find((s: Subject) => s.id === subjectId);
        if (subject) setSelectedSubjectName(subject.name);
      }
    }

    if (categoryIdParam) {
      const categoryId = parseInt(categoryIdParam, 10);
      if (!isNaN(categoryId)) {
        setSelectedCategoryId(categoryId);
        setActive(categoryId);
      }
    }

    if (topicIdParam) {
      setSelectedTopicId(topicIdParam);
    }

    if (subtopicParam) {
      setSelectedSubtopic(
        decodeURIComponent(subtopicParam.replace(/\+/g, ' '))
      );
    }

    setIsUrlInitialized(true);
    setIsUpdating(false);
  }, [searchParams, isUrlInitialized, subjects, resourceType]);

  // Set subject name when subjects load
  useEffect(() => {
    if (selectedSubjectId && subjects.length > 0) {
      const subject = subjects.find((s: Subject) => s.id === selectedSubjectId);
      if (subject && selectedSubjectName !== subject.name) {
        setSelectedSubjectName(subject.name);
      }
    }
  }, [subjects, selectedSubjectId, selectedSubjectName]);

  // Auto-select first subject if none selected
  useEffect(() => {
    if (
      isLoadingSubjects ||
      subjects.length === 0 ||
      selectedSubjectId !== null ||
      !resourceType
    )
      return;
    if (!isUrlInitialized && searchParams.has('subjectId')) return;

    const firstSubject = subjects[0];
    if (firstSubject) {
      setSelectedSubjectId(firstSubject.id);
      setSelectedSubjectName(firstSubject.name);
      updateURL({ subjectId: firstSubject.id });
      setIsUrlInitialized(true);
    }
  }, [
    subjects,
    isLoadingSubjects,
    selectedSubjectId,
    updateURL,
    isUrlInitialized,
    searchParams,
    resourceType,
  ]);

  // Auto-select first category if categories are enabled
  useEffect(() => {
    if (
      !categoriesEnabled ||
      categories.length === 0 ||
      selectedCategoryId !== null
    )
      return;
    if (!isUrlInitialized && searchParams.has('categoryId')) return;

    const firstCategory = categories[0];
    if (firstCategory) {
      setSelectedCategoryId(firstCategory.id);
      setActive(firstCategory.id);
      updateURL({ categoryId: firstCategory.id });
    }
  }, [
    categories,
    categoriesEnabled,
    selectedCategoryId,
    updateURL,
    isUrlInitialized,
    searchParams,
  ]);

  // Validate selected topic exists
  useEffect(() => {
    if (
      !shouldFetchTopics ||
      isLoadingTopics ||
      !isUrlInitialized ||
      !searchParams
    )
      return;
    if (topics.length === 0) return;

    if (selectedTopicId) {
      const topicExists = topics.some(
        (topic: Topic) => topic.id === selectedTopicId
      );
      if (!topicExists && searchParams.get('topicId') !== selectedTopicId) {
        setSelectedTopicId(null);
        setSelectedSubtopic(null);
        updateURL({ topicId: null, subtopic: null });
        return;
      }

      if (selectedSubtopic) {
        const topic = topics.find((t: Topic) => t.id === selectedTopicId);
        if (
          topic &&
          !topic.subtopics?.includes(selectedSubtopic) &&
          searchParams.get('subtopic') !== selectedSubtopic
        ) {
          setSelectedSubtopic(null);
          updateURL({ subtopic: null });
        }
      }
    }
  }, [
    topics,
    shouldFetchTopics,
    isLoadingTopics,
    selectedTopicId,
    selectedSubtopic,
    updateURL,
    isUrlInitialized,
    searchParams,
  ]);

  // Scroll to highlighted content
  useEffect(() => {
    if (selectedSubtopic && contentRef.current && content) {
      const timer = setTimeout(() => {
        const highlightedElement =
          contentRef.current?.querySelector('.highlight');
        if (highlightedElement) {
          highlightedElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedSubtopic, content]);

  // Highlight content
  const highlightedContent = useMemo(() => {
    if (!content?.content || !selectedSubtopic) return content?.content || '';
    const escapedSubtopic = selectedSubtopic.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );
    const pattern = new RegExp(`(${escapedSubtopic})`, 'gi');
    return content.content.replace(
      pattern,
      '<span class="highlight">$1</span>'
    );
  }, [content?.content, selectedSubtopic]);

  // Event handlers
  const handleSubjectSelect = useCallback(
    (subjectId: number, subjectName: string) => {
      if (selectedSubjectId === subjectId) return;
      setSelectedSubjectId(subjectId);
      setSelectedSubjectName(subjectName);
      setSelectedCategoryId(null);
      setSelectedTopicId(null);
      setSelectedSubtopic(null);
      setActive(0);
      setIsSubjectScreen(2);
      updateURL({
        subjectId,
        categoryId: null,
        topicId: null,
        subtopic: null,
      });
    },
    [selectedSubjectId, updateURL]
  );

  const handleCategorySelect = useCallback(
    (categoryId: number) => {
      if (selectedCategoryId === categoryId) return;
      setActive(categoryId);
      setSelectedCategoryId(categoryId);
      setSelectedTopicId(null);
      setSelectedSubtopic(null);
      updateURL({ categoryId, topicId: null, subtopic: null });
    },
    [selectedCategoryId, updateURL]
  );

  const handleTopicSelect = useCallback(
    (topicId: string) => {
      if (selectedTopicId === topicId) {
        setSelectedTopicId(null);
        setSelectedSubtopic(null);
        updateURL({ topicId: null, subtopic: null });
      } else {
        setSelectedTopicId(topicId);
        setSelectedSubtopic(null);
        updateURL({ topicId, subtopic: null });
      }
    },
    [selectedTopicId, updateURL]
  );

  const handleSubtopicSelect = useCallback(
    (subtopic: string) => {
      if (selectedSubtopic === subtopic) return;
      setSelectedSubtopic(subtopic);
      updateURL({ subtopic });
    },
    [selectedSubtopic, updateURL]
  );

  const handleMobileSubtopicSelect = useCallback(
    (subtopic: string) => {
      setSelectedSubtopic(subtopic);
      setIsSubjectOpen(false);
      setIsSubjectScreen(1);
      updateURL({ subtopic });
    },
    [updateURL]
  );

  const handleMobileSubjectToggle = useCallback(() => {
    setIsSubjectOpen(!isSubjectOpen);
    setIsSubjectScreen(1);
  }, [isSubjectOpen]);

  // Render functions
  const renderCategorySwiper = useCallback(
    (isMobile = false) => {
      if (!categoriesEnabled || categories.length === 0) return null;

      return (
        <Swiper
          ref={swiperRef}
          modules={[FreeMode, Mousewheel]}
          freeMode={true}
          mousewheel={{ forceToAxis: true, sensitivity: 1 }}
          slidesPerView="auto"
          spaceBetween={10}
          className={`w-full ${isMobile ? 'mt-4' : ''}`}
        >
          {categories.map((category: Category) => (
            <SwiperSlide
              key={category.id}
              style={{ width: 'auto', height: 'auto' }}
            >
              <div
                className={`${
                  category.id === active
                    ? 'bg-primary text-white'
                    : 'bg-[#EFEFF2] text-black'
                } rounded-full px-${isMobile ? '4' : '6'} py-${
                  isMobile ? '2' : '3'
                } text-xs font-normal cursor-pointer whitespace-nowrap`}
                onClick={() => handleCategorySelect(category.id)}
              >
                {category.name}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      );
    },
    [categories, categoriesEnabled, active, handleCategorySelect]
  );

  const renderTopicsAccordion = useCallback(
    (isMobile = false) => {
      if (isLoadingTopics) {
        return [...Array(5)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-10 w-full" />
          </div>
        ));
      }

      if (topics.length === 0) {
        return (
          <div className="text-center py-4 text-gray-500">
            {shouldFetchTopics
              ? 'No topics available'
              : 'Select a subject to view topics'}
          </div>
        );
      }

      // Find the topic that contains the selected subtopic
      const topicWithSelectedSubtopic = selectedSubtopic
        ? topics.find((topic: Topic) =>
            topic.subtopics?.includes(selectedSubtopic)
          )
        : null;

      // Determine the value to use for the accordion
      const accordionValue = selectedSubtopic
        ? topicWithSelectedSubtopic?.id
        : selectedTopicId || undefined;

      return (
        <Accordion
          type="single"
          collapsible
          value={accordionValue}
          onValueChange={value => {
            // Only update topic if not triggered by selectedSubtopic
            if (!selectedSubtopic || value !== topicWithSelectedSubtopic?.id) {
              handleTopicSelect(value);
            }
          }}
          className="w-full"
        >
          {topics.map((topic: Topic) => {
            const isSelected = topic.id === accordionValue;

            return (
              <AccordionItem
                key={topic.id}
                value={topic.id}
                className="border-b-0"
              >
                <AccordionTrigger
                  className={`p-2 hover:no-underline ${
                    isSelected ? 'text-primary' : 'text-[#595959]'
                  }`}
                >
                  <span className="font-semibold text-left">{topic.title}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  {topic.subtopics?.length > 0 && (
                    <div className="ml-4 mt-1 space-y-1">
                      {topic.subtopics.map((subtopic, index) => (
                        <div
                          key={`${topic.id}-${index}`}
                          className={`p-2 cursor-pointer text-sm rounded transition-colors ${
                            selectedSubtopic === subtopic
                              ? 'bg-primary/10 text-primary font-medium'
                              : 'text-[#595959] hover:bg-gray-100'
                          }`}
                          onClick={e => {
                            e.stopPropagation();
                            if (isMobile) {
                              handleMobileSubtopicSelect(subtopic);
                            } else {
                              handleSubtopicSelect(subtopic);
                            }
                          }}
                        >
                          {subtopic}
                        </div>
                      ))}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      );
    },
    [
      isLoadingTopics,
      topics,
      shouldFetchTopics,
      selectedTopicId,
      selectedSubtopic,
      handleTopicSelect,
      handleSubtopicSelect,
      handleMobileSubtopicSelect,
    ]
  );

  const renderSubjectsList = useCallback(() => {
    if (isLoadingSubjects) {
      return [...Array(5)].map((_, i) => (
        <Skeleton key={i} className="h-10 w-full rounded-lg" />
      ));
    }

    if (subjects.length === 0) {
      return (
        <div className="text-center py-4 text-gray-500">
          No subjects available
        </div>
      );
    }

    return subjects.map((subject: Subject) => (
      <div
        key={subject.id}
        className={`p-2 cursor-pointer rounded-lg font-semibold transition-colors ${
          selectedSubjectId === subject.id
            ? 'bg-aquamarine text-primary'
            : 'text-[#8C8C8C] hover:bg-gray-100'
        }`}
        onClick={() => handleSubjectSelect(subject.id, subject.name)}
      >
        <p>{subject.name}</p>
      </div>
    ));
  }, [isLoadingSubjects, subjects, selectedSubjectId, handleSubjectSelect]);

  if (!resourceType) {
    return <div>Invalid resource type</div>;
  }

  return (
    <div className="container mx-auto mb-20">
      <p className="text-4xl font-medium mb-4">Resources - {resourceTitle}</p>
      <BreadCrumb
        path={[
          { name: 'Home', path: '/' },
          { name: 'Resources', path: `/resources/` },
          { name: resourceTitle, path: `/resources/${resourceType}` },
        ]}
      />

      <div className="mt-10">
        {/* Desktop Category Swiper */}
        <div className="hidden md:block">
          {isLoadingSubjects ? (
            <div className="flex gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-10 w-24 rounded-full" />
              ))}
            </div>
          ) : (
            renderCategorySwiper()
          )}
        </div>

        {/* Mobile Subject Selector */}
        <button
          className="flex md:hidden items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-sm cursor-pointer"
          onClick={handleMobileSubjectToggle}
        >
          {selectedSubjectName || 'Select Subject'} <LuArrowUpDown />
        </button>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-8">
          {/* Topics Panel (Desktop) */}
          <div className="col-span-1 hidden md:block">
            <div className="rounded-lg [box-shadow:0px_4px_25px_0px_rgba(116,_116,_116,_0.10)] p-3 flex flex-col gap-2">
              {renderTopicsAccordion()}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-span-1 sm:col-span-2 cms-texteditor">
            <div className="border p-4 rounded-lg" ref={contentRef}>
              {isLoadingContent ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              ) : content && content.content ? (
                <div
                  className="mt-4 content-area"
                  dangerouslySetInnerHTML={{
                    __html: highlightedContent,
                  }}
                />
              ) : (
                <div className="text-center py-8 text-gray-500">
                  {selectedTopicId
                    ? 'No content available for this topic'
                    : 'Select a topic to view content'}
                </div>
              )}
            </div>
          </div>

          {/* Subjects Panel (Desktop) */}
          <div className="col-span-1 hidden md:block">
            <div className="rounded-lg [box-shadow:0px_4px_25px_0px_rgba(116,_116,_116,_0.10)] p-3 flex flex-col gap-2">
              {renderSubjectsList()}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer open={isSubjectOpen} onOpenChange={setIsSubjectOpen}>
        <DrawerContent className="h-[55dvh]">
          <div className="overflow-y-scroll">
            {isSubjectScreen === 1 ? (
              <div className="rounded-lg [box-shadow:0px_4px_25px_0px_rgba(116,_116,_116,_0.10)] p-3 flex flex-col gap-2">
                {renderSubjectsList()}
              </div>
            ) : (
              <div className="px-4">
                {isLoadingSubjects ? (
                  <div className="flex gap-2 mb-6 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Skeleton key={i} className="h-10 w-24 rounded-full" />
                    ))}
                  </div>
                ) : (
                  renderCategorySwiper(true)
                )}

                <div className="rounded-lg p-3 flex flex-col gap-2">
                  {renderTopicsAccordion(true)}
                </div>
              </div>
            )}
          </div>
        </DrawerContent>
      </Drawer>

      <style>{`
        .highlight {
          background-color: #00b5ad94;
          padding: 0.1em 0.2em;
          border-radius: 0.2em;
          font-weight: bold;
          transition: background-color 0.2s ease;
        }
        .content-area p {
          margin-bottom: 1rem;
          line-height: 1.6;
        }
        .content-area ul, .content-area ol {
          margin-bottom: 1rem;
          padding-left: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default ResourceCMS;
