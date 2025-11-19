'use client';
import { useEffect, useState, ReactNode, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { CiSearch, CiFilter } from 'react-icons/ci';
import { Checkbox } from '@/components/ui/checkbox';
import { Rate } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCloseOutline } from 'react-icons/io5';
import {
  useCategories,
  useCourseFilters,
  useLanguageList,
} from '@/services/api';
import CourseFilterResults from './CourseFilterResults';
import BreadCrumb from '@/components/shared/BreadCrumb';

// Types
interface Language {
  id: number;
  name: string;
}

interface FilterState {
  mainCategory: string;
  categoryId: number | null;
  subCategory: string;
  price: string;
  rating: number;
  search: string;
  languages: number[];
  page: number;
}

// Constants
const DEFAULT_FILTERS: FilterState = {
  mainCategory: '',
  categoryId: null,
  subCategory: '',
  price: '',
  rating: 0,
  search: '',
  languages: [],
  page: 1,
};

const PRICES = ['All Price', '₹100 - ₹500', '₹500 - ₹1000', '₹1000 - ₹1500'];

const RATES = [5, 4, 3, 2, 1];

// Helper Components
interface FilterSectionProps {
  title: string;
  children: ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({ title, children }) => {
  return (
    <div className="bg-[#F7F7F9] rounded-xl p-6 mt-6 flex flex-col gap-4">
      <p className="text-xl font-semibold">{title}</p>
      {children}
    </div>
  );
};

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick?: () => void;
  showFilterButton?: boolean;
  filterCount?: number;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onFilterClick,
  showFilterButton = false,
  filterCount = 0,
}) => {
  const handleClear = () => {
    onChange('');
  };
  return (
    <div className="flex relative gap-2 items-center mt-8 w-full">
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search ..."
          value={value}
          onChange={e => onChange(e.target.value)}
          className="border-[1px] rounded-2xl py-3 pl-10 pr-4 w-full text-sm"
        />
        <button
          onClick={handleClear}
          className="ml-2 text-gray-400 hover:text-gray-500 absolute end-2 top-0 flex justify-between items-center h-full"
        >
          <IoCloseOutline className="text-xl" />
        </button>
      </div>
      {showFilterButton && (
        <div
          className="relative w-11 h-11 rounded-full p-2 bg-opal flex aspect-square justify-center items-center text-primary cursor-pointer"
          onClick={onFilterClick}
        >
          <div className="relative">
            <CiFilter className="text-xl" />
            {filterCount > 0 && (
              <div className="absolute -top-1 -right-1">
                <div className="bg-ruby rounded-full w-3 h-3 text-[6px] flex items-center justify-center text-white">
                  {filterCount}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="absolute top-0 h-full flex items-center left-4">
        <CiSearch className="text-lg text-[#C4C4C4]" />
      </div>
    </div>
  );
};

interface FilterContentProps {
  filters: FilterState;
  updateFilters: (newFilters: Partial<FilterState>) => void;
}

const FilterContent: React.FC<FilterContentProps> = ({
  filters,
  updateFilters,
}) => {
  const { data: languagesData, isLoading: isLanguageListLoading } =
    useLanguageList();

  const languages = Array.isArray(languagesData)
    ? languagesData.filter(
        (lang): lang is Language =>
          typeof lang === 'object' &&
          lang !== null &&
          'id' in lang &&
          'name' in lang
      )
    : [];

  const handlePriceChange = (price: string, checked: boolean) => {
    if (checked) {
      updateFilters({ price, page: 1 });
    } else {
      updateFilters({ price: '', page: 1 });
    }
  };

  const handleRatingChange = (rating: number, checked: boolean) => {
    if (checked) {
      updateFilters({ rating, page: 1 });
    } else {
      updateFilters({ rating: 0, page: 1 });
    }
  };

  const handleLanguageChange = (languageId: number, checked: boolean) => {
    const updatedLanguages = checked
      ? [...filters.languages, languageId]
      : filters.languages.filter(id => id !== languageId);

    updateFilters({ languages: updatedLanguages, page: 1 });
  };

  return (
    <div className="flex flex-col">
      <FilterSection title="Languages">
        <div className="space-y-3">
          {!isLanguageListLoading &&
            languages.map(language => (
              <div key={language.id} className="flex items-center space-x-3">
                <Checkbox
                  id={`language-${language.id}`}
                  checked={filters.languages.includes(language.id)}
                  onCheckedChange={checked =>
                    handleLanguageChange(language.id, checked as boolean)
                  }
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label
                  htmlFor={`language-${language.id}`}
                  className="text-sm font-medium leading-none cursor-pointer select-none"
                >
                  {language.name}
                </label>
              </div>
            ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="space-y-3">
          {PRICES.map((price, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Checkbox
                id={`price-${index}`}
                checked={filters.price === price}
                onCheckedChange={checked =>
                  handlePriceChange(price, checked as boolean)
                }
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <label
                htmlFor={`price-${index}`}
                className="text-sm font-medium leading-none cursor-pointer select-none"
              >
                {price}
              </label>
            </div>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Ratings">
        <div className="space-y-3">
          {RATES.map((rating, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Checkbox
                id={`rating-${index}`}
                checked={filters.rating === rating}
                onCheckedChange={checked =>
                  handleRatingChange(rating, checked as boolean)
                }
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <Rate disabled defaultValue={rating} style={{ fontSize: 16 }} />
            </div>
          ))}
        </div>
      </FilterSection>
    </div>
  );
};

// src/types/course.ts
export interface Course {
  id: number;
  slug: string;
  name: string;
  mrp: number;
  sale_price: number;
  thumbnail_image: string;
  start_date: string;
  end_date: string;
  language: { id: number; name: string }[];
  subject: { id: number; name: string }[];
  main_category: number;
  sub_category: number;
  sub_category_name: string;
  main_category_name: string;
  formatted_start_date: string;
  formatted_end_date: string;
  average_rating: number;
  is_saved: boolean;
  free_course: boolean;
}

// Main Component
export default function CourseFilterPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const { data: categories = [] } = useCategories();

  const calculateFilterCount = (filters: FilterState): number => {
    let count = 0;

    if (filters.languages.length > 0) {
      count += filters.languages.length;
    }

    if (filters.price && filters.price !== 'All Price') {
      count += 1;
    }

    if (filters.rating > 0) {
      count += 1;
    }

    if (filters.search) {
      count += 1;
    }

    if (filters.mainCategory) {
      count += 1;
    }

    return count;
  };

  const filterCount = calculateFilterCount(filters);

  // Single useEffect to read URL parameters
  useEffect(() => {
    const mainCategory = searchParams.get('mainCategory') || '';
    const categoryId = searchParams.get('categoryId')
      ? Number(searchParams.get('categoryId'))
      : null;
    const subCategory = searchParams.get('subCategory') || '';
    const price = searchParams.get('price') || '';
    const rating = Number(searchParams.get('rating')) || 0;
    const search = searchParams.get('search') || '';
    const languages = searchParams.get('languages')
      ? searchParams.get('languages')!.split(',').map(Number)
      : [];
    const page = Number(searchParams.get('page')) || 1;

    setFilters({
      mainCategory,
      categoryId,
      subCategory,
      price,
      rating,
      search,
      languages,
      page,
    });
  }, [searchParams]);

  // Update URL when filters change
  const updateFilters = useCallback(
    (newFilters: Partial<FilterState>) => {
      setFilters(prevFilters => {
        const updatedFilters = { ...prevFilters, ...newFilters };

        const params = new URLSearchParams();

        // Only set parameters that have values
        if (updatedFilters.mainCategory) {
          params.set('mainCategory', updatedFilters.mainCategory);
        }
        if (updatedFilters.categoryId) {
          params.set('categoryId', updatedFilters.categoryId.toString());
        }
        if (updatedFilters.subCategory) {
          params.set('subCategory', updatedFilters.subCategory);
        }
        if (updatedFilters.price && updatedFilters.price !== 'All Price') {
          params.set('price', updatedFilters.price);
        }
        if (updatedFilters.rating > 0) {
          params.set('rating', updatedFilters.rating.toString());
        }
        if (updatedFilters.search) {
          params.set('search', updatedFilters.search);
        }
        if (updatedFilters.languages.length > 0) {
          params.set('languages', updatedFilters.languages.join(','));
        }

        // Always set page parameter
        params.set('page', updatedFilters.page.toString());

        // Use replace to avoid adding to history stack
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });

        return updatedFilters;
      });
    },
    [router, pathname]
  );

  // Handle search debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [filters.search]);

  // Extract price range
  const getPriceRange = () => {
    if (!filters.price || filters.price === 'All Price')
      return { from: '', to: '' };
    if (filters.price === 'Free') return { from: '0', to: '0' };

    const [fromStr, toStr] = filters.price.split(' - ');
    return {
      from: fromStr.replace('₹', ''),
      to: toStr.replace('₹', ''),
    };
  };

  const { from: fromPrice, to: toPrice } = getPriceRange();

  const {
    data: coursesData = { results: [], next: null },
    isLoading: isFiltersLoading,
  } = useCourseFilters(
    filters.categoryId,
    filters.subCategory,
    fromPrice,
    toPrice,
    filters.rating,
    debouncedSearch,
    filters.languages.length > 0 ? filters.languages : undefined,
    filters.page
  );

  // Update all courses when new data arrives
  useEffect(() => {
    if (coursesData?.results && coursesData.results.length > 0) {
      setAllCourses(prev => {
        // If we're on page 1, replace all courses, otherwise append
        if (filters.page === 1) {
          return [...coursesData.results];
        }
        return [...prev, ...coursesData.results];
      });

      // Check if there are more pages to load
      setHasMore(!!coursesData.next);
    } else if (coursesData?.results && coursesData.results.length === 0) {
      // If empty results are returned on page 1, clear courses
      if (filters.page === 1) {
        setAllCourses([]);
      }
      setHasMore(false);
    }
  }, [coursesData, filters.page]);

  const handleLoadMore = () => {
    if (hasMore && !isFiltersLoading) {
      const nextPage = filters.page + 1;
      updateFilters({ page: nextPage });
    }
  };

  const handleCategoryClick = (
    categoryName: string,
    categoryId: number | null
  ) => {
    const isSameCategory = filters.mainCategory === categoryName;

    if (isSameCategory) {
      // If the same category is clicked again, reset the filters
      setFilters(DEFAULT_FILTERS);
      router.replace(pathname);
      setAllCourses([]);
    } else {
      // If a different category is clicked, update the filters
      updateFilters({
        mainCategory: categoryName === 'All Courses' ? '' : categoryName,
        categoryId: categoryName === 'All Courses' ? null : categoryId,
        subCategory: '',
        page: 1,
      });
      setAllCourses([]);
    }
  };

  const clearAllFilters = () => {
    setFilters(DEFAULT_FILTERS);
    router.replace(pathname);
    setAllCourses([]);
  };

  const areFiltersActive = (filters: FilterState): boolean => {
    return (
      filters.mainCategory !== '' ||
      filters.categoryId !== null ||
      filters.subCategory !== '' ||
      filters.price !== '' ||
      filters.rating !== 0 ||
      filters.search !== '' ||
      filters.languages.length > 0
    );
  };

  return (
    <div>
      <div className="container mx-auto">
        <BreadCrumb
          path={[
            { name: 'Home', path: '/' },
            { name: 'Courses', path: `/all-courses` },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-10 gap-4">
          {/* Desktop Filters */}
          <div className="md:col-span-2 hidden md:block">
            <SearchBar
              value={filters.search}
              onChange={value => updateFilters({ search: value, page: 1 })}
            />
            {areFiltersActive(filters) && (
              <button
                onClick={clearAllFilters}
                className="mt-4 text-sm text-primary border border-primary rounded-md px-2 py-1 hover:bg-primary hover:text-white"
              >
                Clear All Filters
              </button>
            )}
            <FilterContent filters={filters} updateFilters={updateFilters} />
          </div>

          {/* Mobile Search */}
          <div className="flex md:hidden">
            <SearchBar
              value={filters.search}
              onChange={value => updateFilters({ search: value, page: 1 })}
              onFilterClick={() => setShowFilters(!showFilters)}
              showFilterButton
              filterCount={filterCount}
            />
          </div>

          {/* Course Results */}
          <div className="md:col-span-8">
            <CourseFilterResults
              categories={categories}
              handleCategoryClick={handleCategoryClick}
              activeCourse={filters.mainCategory || 'All Courses'}
              courses={allCourses}
              isLoading={isFiltersLoading}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black z-20"
            />
            <motion.div
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%', transition: { duration: 0.3 } }}
              className="fixed inset-y-0 left-0 w-72 bg-white shadow-lg z-30 overflow-y-auto"
            >
              <div className="p-6">
                <div className="mt-2 mb-4 flex justify-between items-center">
                  <p className="text-[#6B7280] text-xl">Filter</p>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IoCloseOutline
                      className="text-xl cursor-pointer"
                      onClick={() => setShowFilters(false)}
                    />
                  </motion.div>
                </div>
                {areFiltersActive(filters) && (
                  <button
                    onClick={clearAllFilters}
                    className="mt-4 text-sm text-primary border border-primary rounded-md px-2 py-1 hover:bg-primary hover:text-white"
                  >
                    Clear All Filters
                  </button>
                )}
                <FilterContent
                  filters={filters}
                  updateFilters={updateFilters}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
