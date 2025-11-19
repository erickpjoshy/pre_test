'use client';
import BreadCrumb from '@/components/shared/BreadCrumb';
import {
  useStudyMaterialCategoryDataList,
  useStudyMaterialCategoryList,
} from '@/services/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useEffect, useRef, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import PDFCard from '@/components/shared/PDFCard';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { CiFilter } from 'react-icons/ci';
import { useSearchParams, useRouter } from 'next/navigation';

interface StudyMaterialCategory {
  id: number;
  name: string;
  category_type: 'Class' | 'Subject';
  resource_classes?: { id: number; name: string }[];
  subjects?: { id: number; name: string }[];
}

export default function StudyMaterials() {
  const swiperRef = useRef(null);
  const { data: studyMaterialCategoryList } = useStudyMaterialCategoryList();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get initial values from URL params
  const initialActive = searchParams.get('category')
    ? parseInt(searchParams.get('category') as string)
    : null;
  const initialTypeId =
    searchParams.get('subject_id') || searchParams.get('class_id') || null;

  const [active, setActive] = useState<number | null>(initialActive);
  const [type, setType] = useState<'Class' | 'Subject' | null>(null);
  const [typeId, setTypeId] = useState<number | null>(
    initialTypeId ? parseInt(initialTypeId) : null
  );
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);

  useEffect(() => {
    if (studyMaterialCategoryList && studyMaterialCategoryList.length > 0) {
      // If no active category in URL, set the first one as default
      if (!initialActive) {
        const firstCategory = studyMaterialCategoryList[0];
        setActive(firstCategory.id);
        setType(firstCategory.category_type);
        updateUrlParams(
          firstCategory.id.toString(),
          null,
          firstCategory.category_type
        );
      } else {
        // Find the category from URL and set its type
        const category = studyMaterialCategoryList.find(
          (c: StudyMaterialCategory) => c.id === initialActive
        );
        if (category) {
          setType(category.category_type);
        }
      }
    }
  }, [studyMaterialCategoryList, initialActive]);

  const { data: studyMaterialCategoryDataList } =
    useStudyMaterialCategoryDataList(
      active || undefined,
      type || undefined,
      typeId || undefined
    );

  // Function to update URL parameters
  const updateUrlParams = (
    category: string | null,
    id: number | null,
    categoryType: 'Class' | 'Subject' | null
  ) => {
    const params = new URLSearchParams();

    if (category) {
      params.set('category', category);
    }

    if (id && categoryType) {
      if (categoryType === 'Subject') {
        params.set('subject_id', id.toString());
        params.delete('class_id');
      } else if (categoryType === 'Class') {
        params.set('class_id', id.toString());
        params.delete('subject_id');
      }
    } else {
      params.delete('subject_id');
      params.delete('class_id');
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleTypeIdChange = (id: number) => {
    const newTypeId = typeId === id ? null : id;
    setTypeId(newTypeId);
    updateUrlParams(active ? active.toString() : null, newTypeId, type);
  };

  const toggleFilters = () => {
    setIsFiltersVisible(!isFiltersVisible);
  };

  // Function to handle category change
  const handleCategoryChange = (studymaterial: StudyMaterialCategory) => {
    setActive(studymaterial.id);
    setType(studymaterial.category_type);
    setTypeId(null); // Reset typeId when changing category
    updateUrlParams(
      studymaterial.id.toString(),
      null,
      studymaterial.category_type
    );
  };

  // Check if a checkbox should be checked based on URL params
  const isChecked = (id: number) => {
    if (!type) return false;

    if (type === 'Subject') {
      return searchParams.get('subject_id') === id.toString();
    } else if (type === 'Class') {
      return searchParams.get('class_id') === id.toString();
    }
    return false;
  };

  return (
    <div className="container mx-auto mb-20 relative">
      <p className="text-4xl font-medium mb-4">Study Materials</p>
      <BreadCrumb
        path={[
          { name: 'Home', path: '/' },
          { name: 'Resources', path: `/resources/` },
          {
            name: 'Study Materials',
            path: `/resources/study-materials`,
          },
        ]}
      />

      {/* Filter Button */}
      <div className="flex justify-end">
        <button
          onClick={toggleFilters}
          className="md:hidden mt-4 bg-aquamarine text-primary rounded-full p-1 w-10 h-10 text-sm font-medium flex justify-center items-center"
        >
          <CiFilter size={18} />
        </button>
      </div>

      {/* Filter Drawer */}
      <AnimatePresence>
        {isFiltersVisible && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 left-0 h-full w-full md:w-80 bg-white z-50 shadow-lg overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <p className="text-2xl font-semibold">Filter</p>
                <button
                  onClick={toggleFilters}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Dynamic Category Filters */}
              {active && studyMaterialCategoryList && (
                <div className="flex bg-[#F7F7F9] rounded-xl p-6 flex-col gap-4">
                  <p className="text-xl font-medium mb-4">
                    {
                      studyMaterialCategoryList.find(
                        (studymaterial: StudyMaterialCategory) =>
                          studymaterial.id === active
                      )?.category_type
                    }
                  </p>
                  <div className="space-y-3">
                    {studyMaterialCategoryList.find(
                      (studymaterial: StudyMaterialCategory) =>
                        studymaterial.id === active
                    )?.category_type === 'Class' ? (
                      <>
                        {studyMaterialCategoryList
                          .find(
                            (studymaterial: StudyMaterialCategory) =>
                              studymaterial.id === active
                          )
                          ?.resource_classes?.map((resourceClass: any) => (
                            <div
                              key={resourceClass.id}
                              className="flex items-center gap-3"
                            >
                              <Checkbox
                                id={`class-${resourceClass.id}`}
                                checked={isChecked(resourceClass.id)}
                                onCheckedChange={() =>
                                  handleTypeIdChange(resourceClass.id)
                                }
                              />
                              <label
                                htmlFor={`class-${resourceClass.id}`}
                                className="text-gray-700"
                              >
                                {resourceClass.name}
                              </label>
                            </div>
                          ))}
                      </>
                    ) : (
                      <>
                        {studyMaterialCategoryList
                          .find(
                            (studymaterial: StudyMaterialCategory) =>
                              studymaterial.id === active
                          )
                          ?.subjects?.map((subject: any) => (
                            <div
                              key={subject.id}
                              className="flex items-center gap-3"
                            >
                              <Checkbox
                                id={`subject-${subject.id}`}
                                checked={isChecked(subject.id)}
                                onCheckedChange={() =>
                                  handleTypeIdChange(subject.id)
                                }
                              />
                              <label
                                htmlFor={`subject-${subject.id}`}
                                className="text-gray-700"
                              >
                                {subject.name}
                              </label>
                            </div>
                          ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {isFiltersVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-40 md:hidden"
            onClick={toggleFilters}
          />
        )}
      </AnimatePresence>

      <div className="mt-4 sm:mt-8 grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="hidden md:flex bg-[#F7F7F9] rounded-xl p-6 flex-col gap-4">
            <p className="text-xl font-semibold">
              {
                studyMaterialCategoryList?.find(
                  (studymaterial: StudyMaterialCategory) =>
                    studymaterial.id === active
                )?.category_type
              }
            </p>
            <div className="mt-2">
              {studyMaterialCategoryList?.find(
                (studymaterial: StudyMaterialCategory) =>
                  studymaterial.id === active
              )?.category_type === 'Class' ? (
                <div className="flex flex-col gap-4">
                  {studyMaterialCategoryList
                    ?.find(
                      (studymaterial: StudyMaterialCategory) =>
                        studymaterial.id === active
                    )
                    ?.resource_classes?.map((resourceClass: any) => (
                      <div
                        key={resourceClass.id}
                        className="flex items-center gap-2"
                      >
                        <Checkbox
                          checked={isChecked(resourceClass.id)}
                          onCheckedChange={() =>
                            handleTypeIdChange(resourceClass.id)
                          }
                        />
                        <div>{resourceClass.name}</div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {studyMaterialCategoryList
                    ?.find(
                      (studymaterial: StudyMaterialCategory) =>
                        studymaterial.id === active
                    )
                    ?.subjects?.map((subject: any) => (
                      <div key={subject.id} className="flex items-center gap-2">
                        <Checkbox
                          checked={isChecked(subject.id)}
                          onCheckedChange={() => handleTypeIdChange(subject.id)}
                        />
                        <div>{subject.name}</div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <Swiper
            ref={swiperRef}
            modules={[FreeMode, Mousewheel]}
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
            }}
            slidesPerView="auto"
            spaceBetween={10}
            className="w-full"
          >
            {studyMaterialCategoryList?.map(
              (studymaterial: StudyMaterialCategory) => (
                <SwiperSlide key={studymaterial.id} style={{ width: 'auto' }}>
                  <div
                    className={`${
                      studymaterial.id === active
                        ? 'bg-primary text-white'
                        : 'bg-[#EFEFF2] text-black'
                    } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                    onClick={() => handleCategoryChange(studymaterial)}
                  >
                    {studymaterial.name}
                  </div>
                </SwiperSlide>
              )
            )}
          </Swiper>
          {studyMaterialCategoryDataList?.length === 0 ? (
            <p className="text-center py-20">No PDFs found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
              {studyMaterialCategoryDataList?.map((pdf: any) => (
                <PDFCard
                  key={pdf.id}
                  title={pdf.name}
                  language={pdf.language_name}
                  pdfFile={pdf.study_material}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
