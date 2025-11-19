'use client';
import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Rate } from 'antd';
import { Modal } from 'antd';
import { CalenderIcon } from '@/public/assets/SvgIcons';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode, Mousewheel } from 'swiper/modules';
import {
  useCourseReviewSubmit,
  useInstructorReviewSubmit,
  useProfileCompletedCourse,
  useProfileOngoingCourse,
} from '@/services/api';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import StarRating from '@/components/shared/StarRating';
import { MdOutlineStarPurple500 } from 'react-icons/md';
import { FcCheckmark } from 'react-icons/fc';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';

interface Instructor {
  id: number;
  name: string;
  subjects: string[];
  review: boolean | Review;
  profile_picture: string;
  average_rating: number;
}

interface Review {
  rating: number;
  comment: string;
}

interface Course {
  course_id: string;
  course_name: string;
  course_thumbnail: string;
  main_category: string;
  total_progress: number;
  order_id: string;
  purchased: boolean;
  razorpay_order_id: string;
  start_date: string;
  end_date: string;
  review: Review | false;
  instructors: Instructor[];
}

// Initial state constants to avoid repetition
const initialCourseRating = {
  rating: 0,
  comment: '',
  order_id: '',
};

const initialInstructorRating = {
  rating: 0,
  comment: '',
  order_id: '',
  instructor_id: 0,
};

export default function MyCourses() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState(1);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [modalScreen, setModalScreen] = useState(1);
  const [reviewScreenData, setReviewScreenData] = useState<Course | null>(null);
  const [instDetail, setInstDetail] = useState<Instructor | null>(null);
  const [ratingOfCourse, setRatingOfCourse] = useState(initialCourseRating);
  const [ratingOfInstructor, setRatingOfInstructor] = useState(
    initialInstructorRating
  );

  const coursereviewsubmit = useCourseReviewSubmit();
  const instructorreviewsubmit = useInstructorReviewSubmit();

  const handleClose = () => {
    setIsRatingModalOpen(false);
    // Reset all states when modal closes
    setTimeout(() => {
      setModalScreen(1);
      setReviewScreenData(null);
      setInstDetail(null);
      setRatingOfCourse(initialCourseRating);
      setRatingOfInstructor(initialInstructorRating);
    }, 300);
  };

  useEffect(() => {
    if (
      reviewScreenData?.review &&
      typeof reviewScreenData?.review !== 'boolean'
    ) {
      setRatingOfCourse({
        ...initialCourseRating,
        rating: reviewScreenData?.review?.rating,
        comment: reviewScreenData?.review?.comment,
      });
    } else {
      // Reset if no review exists
      setRatingOfCourse(initialCourseRating);
    }
  }, [reviewScreenData?.review]);

  const {
    data: ongoingCourseData,
    isLoading: ongoingCourseLoading,
    refetch: refetchOngoing,
  } = useProfileOngoingCourse(activeTab === 1);

  const {
    data: completedCourseData,
    isLoading: completedCourseLoading,
    refetch: refetchCompleted,
  } = useProfileCompletedCourse(activeTab === 2);

  const coursesToDisplay =
    activeTab === 1 ? ongoingCourseData || [] : completedCourseData || [];

  // Clear data on tab switch
  useEffect(() => {
    if (activeTab === 1) {
      queryClient.removeQueries({ queryKey: ['profileCompletedCourse'] });
      refetchOngoing();
    } else {
      queryClient.removeQueries({ queryKey: ['profileOngoingCourse'] });
      refetchCompleted();
    }
  }, [activeTab]);

  const showModalFun = (courseid: string) => {
    setIsRatingModalOpen(true);
    const filteredData = coursesToDisplay.find(
      (courseData: Course) => courseData.course_id === courseid
    );
    setReviewScreenData(filteredData || null);

    // Reset all rating states when opening modal
    setRatingOfCourse(initialCourseRating);
    setRatingOfInstructor(initialInstructorRating);
    setModalScreen(1);
  };

  const setRatingOfCourseFun = (value: any, type: string) => {
    setRatingOfCourse(prevState => ({ ...prevState, [type]: value }));
  };

  const submitRatingOfCourseFun = async (id: string) => {
    try {
      const newsetRatingOfCourse = {
        ...ratingOfCourse,
        order_id: id,
      };
      const response = await coursereviewsubmit.mutateAsync(
        newsetRatingOfCourse
      );
      if (response) {
        toast.success('Rating submitted successfully');

        if (reviewScreenData) {
          setReviewScreenData({
            ...reviewScreenData,
            review: {
              rating: ratingOfCourse.rating,
              comment: ratingOfCourse.comment,
            },
          });
        }

        // Reset course rating state
        setRatingOfCourse(initialCourseRating);

        queryClient.invalidateQueries({ queryKey: ['profileOngoingCourse'] });
        queryClient.invalidateQueries({ queryKey: ['profileCompletedCourse'] });

        setIsRatingModalOpen(false);
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          'Failed to send Review. Please try again.'
      );
    }
  };

  const instructorSetFun = (inst_id: number) => {
    setModalScreen(2);
    if (reviewScreenData?.instructors) {
      const selectedInst = reviewScreenData.instructors.find(
        instructor => instructor.id === inst_id
      );
      if (selectedInst) {
        setInstDetail(selectedInst);

        if (selectedInst.review && typeof selectedInst.review !== 'boolean') {
          setRatingOfInstructor({
            ...initialInstructorRating,
            rating: selectedInst.review.rating,
            comment: selectedInst.review.comment,
          });
        } else {
          // Reset instructor rating state when switching to a new instructor
          setRatingOfInstructor(initialInstructorRating);
        }
      }
    }
  };

  const setRatingOfInstructorFun = (value: any, type: string) => {
    setRatingOfInstructor(prevState => ({ ...prevState, [type]: value }));
  };

  const submitRatingOfInstructorFun = async (id: string, insid: number) => {
    try {
      const newsetRatingOfInstructor = {
        ...ratingOfInstructor,
        order_id: id,
        instructor_id: insid,
      };
      const response = await instructorreviewsubmit.mutateAsync(
        newsetRatingOfInstructor
      );
      if (response) {
        toast.success('Instructor Rating submitted successfully');

        if (reviewScreenData) {
          const updatedInstructors = reviewScreenData.instructors.map(
            instructor => {
              if (instructor.id === insid) {
                return {
                  ...instructor,
                  review: {
                    rating: ratingOfInstructor.rating,
                    comment: ratingOfInstructor.comment,
                  },
                };
              }
              return instructor;
            }
          );

          setReviewScreenData({
            ...reviewScreenData,
            instructors: updatedInstructors,
          });
        }

        // Reset instructor rating state
        setRatingOfInstructor(initialInstructorRating);

        queryClient.invalidateQueries({ queryKey: ['profileOngoingCourse'] });
        queryClient.invalidateQueries({ queryKey: ['profileCompletedCourse'] });

        setModalScreen(1);
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          'Failed to send instructor review. Please try again.'
      );
    }
  };

  if (ongoingCourseLoading || completedCourseLoading) {
    return (
      <div className="">
        <p className="text-xl sm:text-2xl font-semibold">My Courses</p>
        <div className="flex mt-4 gap-4 flex-wrap mb-10">
          <div
            className={`${
              activeTab === 1
                ? 'bg-primary text-white'
                : 'bg-[#EFEFF2] text-black'
            } rounded-full px-4 py-2 cursor-pointer`}
            onClick={() => setActiveTab(1)}
          >
            In Progress
          </div>
          <div
            className={`${
              activeTab === 2
                ? 'bg-primary text-white'
                : 'bg-[#EFEFF2] text-black'
            } rounded-full px-4 py-2 cursor-pointer`}
            onClick={() => setActiveTab(2)}
          >
            Completed
          </div>
        </div>
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-4 my-4 rounded-lg bg-white p-3 border-[#0000001a] border-[1px] overflow-hidden"
          >
            <div className="grid grid-cols-12 w-full gap-4">
              {/* Thumbnail Skeleton */}
              <div className="col-span-12 sm:col-span-5">
                <Skeleton className="rounded-xl w-full h-[11.8rem]" />
              </div>
              {/* Content Skeleton */}
              <div className="col-span-12 sm:col-span-7 flex flex-col gap-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <div className="flex gap-2 items-center">
                  <Skeleton className="h-2 w-full" />
                  <Skeleton className="h-2 w-12" />
                </div>
                <Skeleton className="h-4 w-1/4" />
                <div className="flex justify-between mt-2 gap-4">
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-24" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <Modal
        open={isRatingModalOpen}
        onCancel={handleClose}
        width={720}
        footer={null}
        closable={false}
        centered
        className=""
        destroyOnClose
      >
        <div>
          {modalScreen === 1 && (
            <div className="">
              <div className="flex justify-between items-center font-semibold">
                <p className="text-2xl d">Give Rating</p>
                <p className="text-sm cursor-pointer" onClick={handleClose}>
                  Close
                </p>
              </div>
              <div className="grid grid-cols-4 w-full gap-4 mt-4">
                <div className="col-span-1">
                  <div className="rounded-xl overflow-hidden bg-black h-20 w-full ">
                    <img
                      src={reviewScreenData?.course_thumbnail}
                      className="w-full h-full object-cover"
                      alt="Course thumbnail"
                    />
                  </div>
                </div>
                <div className="col-span-3 flex flex-col justify-center">
                  <p className="text-base font-semibold">
                    {reviewScreenData?.course_name}
                  </p>
                  <div className="py-2 flex items-center gap-1 text-[13px]">
                    <CalenderIcon />
                    <div className="text-[#00000099]">
                      {reviewScreenData?.start_date} to{' '}
                      {reviewScreenData?.end_date}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-base font-semibold mt-3">Give your rating</p>
              <div className="cursor-pointer mt-2">
                <Rate
                  value={ratingOfCourse.rating}
                  style={{ fontSize: 24 }}
                  onChange={value => {
                    setRatingOfCourseFun(value, 'rating');
                  }}
                />
              </div>

              <div className="mt-5">
                {(reviewScreenData?.instructors ?? []).length > 0 && (
                  <div>
                    <p className="text-base font-semibold mb-6">
                      Rate your mentors
                    </p>
                    <Swiper
                      freeMode={true}
                      mousewheel={{
                        forceToAxis: true,
                        sensitivity: 1,
                      }}
                      slidesPerView={1}
                      spaceBetween={20}
                      breakpoints={{
                        375: {
                          slidesPerView: 2,
                          spaceBetween: 10,
                        },
                        640: {
                          slidesPerView: 2,
                          spaceBetween: 20,
                        },
                        768: {
                          slidesPerView: 4,
                          spaceBetween: 40,
                        },
                        1024: {
                          slidesPerView: 4,
                          spaceBetween: 40,
                        },
                      }}
                      grabCursor
                      className="w-full"
                      modules={[FreeMode, Mousewheel]}
                    >
                      {reviewScreenData?.instructors?.map(instructor => (
                        <SwiperSlide key={instructor.id}>
                          <div className="flex justify-center w-full flex-col items-center">
                            <div
                              className="w-16 h-16 rounded-full overflow-hidden cursor-pointer"
                              onClick={() => instructorSetFun(instructor.id)}
                            >
                              <img
                                src={instructor.profile_picture}
                                className="w-full h-full object-cover"
                                alt={instructor.name}
                              />
                            </div>
                            <p className="text-base mt-2">{instructor.name}</p>
                            <div className="flex flex-wrap gap-1 items-center justify-center text-ellipsis line-clamp-2">
                              <p className="text-sm line-clamp-1 text-ellipsis">
                                {instructor.subjects[0]}
                              </p>
                            </div>
                            {instructor?.review &&
                              typeof instructor.review !== 'boolean' && (
                                <div className="flex items-center gap-1">
                                  <MdOutlineStarPurple500
                                    color={'#FFD738'}
                                    size={16}
                                  />
                                  <p className="text-sm line-clamp-1 text-ellipsis">
                                    {(instructor.review as Review).rating}{' '}
                                  </p>
                                  {(instructor.review as Review).rating > 0 && (
                                    <div className="rounded-full border-[1px] p-[.1rem] border-green-500 w-3 h-3 flex items-center justify-center">
                                      <FcCheckmark />
                                    </div>
                                  )}
                                </div>
                              )}
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                )}

                <p className="text-base font-semibold mt-4 mb-2">Feedback</p>
                <textarea
                  className="w-full rounded-md border-[1px] h-20 p-2"
                  placeholder="Write Something"
                  value={ratingOfCourse?.comment}
                  onChange={e => {
                    setRatingOfCourseFun(e.target.value, 'comment');
                  }}
                />
                <button
                  className="bg-primary text-white px-4 py-3 text-sm font-semibold rounded-md w-full mt-2"
                  onClick={() => {
                    if (reviewScreenData?.order_id) {
                      submitRatingOfCourseFun(reviewScreenData.order_id);
                    }
                  }}
                  disabled={coursereviewsubmit.isPending}
                >
                  {coursereviewsubmit.isPending
                    ? 'Submitting...'
                    : 'Submit Rating'}
                </button>
              </div>
            </div>
          )}
          {modalScreen === 2 && (
            <div>
              <p
                className="text-sm cursor-pointer"
                onClick={() => {
                  setModalScreen(1);
                  // Reset instructor rating when going back
                  setRatingOfInstructor(initialInstructorRating);
                }}
              >
                Back
              </p>
              <p className="text-xl font-semibold text-center mt-2">
                Rate your mentors
              </p>
              <div className="flex justify-center flex-col items-center gap-4">
                <div className="rounded-full overflow-hidden bg-black h-28 w-28 mt-4 ">
                  <img
                    src={instDetail?.profile_picture}
                    className="w-full h-full object-cover"
                    alt={instDetail?.name}
                  />
                </div>
                <p className="text-lg font-semibold">{instDetail?.name}</p>
                <Rate
                  value={ratingOfInstructor.rating}
                  onChange={value => {
                    setRatingOfInstructorFun(value, 'rating');
                  }}
                  style={{ fontSize: 24 }}
                />
                <p className="text-base font-semibold mt-4 mb-2 w-full">
                  Feedback
                </p>
                <textarea
                  className="w-full rounded-md border-[1px] h-20 p-2"
                  placeholder="Write Something"
                  onChange={e => {
                    setRatingOfInstructorFun(e.target.value, 'comment');
                  }}
                  value={ratingOfInstructor?.comment}
                />
                <button
                  className="bg-primary text-white px-4 py-3 text-sm font-semibold rounded-md w-full mt-2"
                  onClick={() => {
                    if (reviewScreenData?.order_id && instDetail?.id) {
                      submitRatingOfInstructorFun(
                        reviewScreenData.order_id,
                        instDetail?.id
                      );
                    }
                  }}
                  disabled={instructorreviewsubmit.isPending}
                >
                  {instructorreviewsubmit.isPending
                    ? 'Submitting...'
                    : 'Submit Rating'}
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>
      <p className="text-xl sm:text-2xl font-semibold">My Courses</p>
      <div className="flex my-4 gap-4 flex-wrap">
        <div
          className={`${
            activeTab === 1
              ? 'bg-primary text-white'
              : 'bg-[#EFEFF2] text-black'
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => setActiveTab(1)}
        >
          In Progress
        </div>
        <div
          className={`${
            activeTab === 2
              ? 'bg-primary text-white'
              : 'bg-[#EFEFF2] text-black'
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => setActiveTab(2)}
        >
          Completed
        </div>
      </div>
      <div className="mt-10">
        {coursesToDisplay?.length <= 0 ? (
          <div className="text-center py-10 text-gray-500 my-20 md:my-20 flex flex-col items-center gap-6">
            <div className="w-56 md:w-64">
              <img
                src="/assets/nodata/no-data-1.webp"
                alt="No Data"
                className="w-full h-full"
              />
            </div>
            No Courses found.
          </div>
        ) : (
          coursesToDisplay?.map((course: Course) => (
            <div
              key={course?.course_id}
              className="flex flex-col md:flex-row gap-4 my-4 rounded-lg bg-white p-3 border-[#0000001a] border-[1px] overflow-hidden"
            >
              <div className="grid grid-cols-12 w-full gap-4">
                <div className="col-span-12 sm:col-span-5">
                  <div className="rounded-xl overflow-hidden w-full max-h-[11.8rem]">
                    <img
                      src={course?.course_thumbnail}
                      className="w-full h-full object-cover"
                      alt={course?.course_name}
                    />
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-7 flex flex-col gap-3">
                  <div className="flex justify-between items-center flex-wrap">
                    <p className="text-base font-semibold">
                      {course?.course_name}
                    </p>
                    <p className="text-xs hidden md:block">
                      Purchase id:
                      <span className="font-semibold">
                        {' '}
                        #{course?.order_id}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal w-fit">
                      {course?.main_category}
                    </div>
                    <p className="text-xs block md:hidden">
                      Purchase id:
                      <span className="font-semibold">
                        {' '}
                        #{course?.order_id}
                      </span>
                    </p>
                  </div>
                  <div>
                    <div className="flex gap-2 items-center">
                      <Progress value={course?.total_progress} />
                      <div className="w-12 font-semibold text-end">
                        {course?.total_progress}%
                      </div>
                    </div>

                    {activeTab === 1 ? (
                      <p className="text-green-600 text-sm">In Progress</p>
                    ) : (
                      <p className="text-green-600 text-sm">Completed</p>
                    )}
                  </div>
                  <div className="flex justify-between mt-2 gap-4 flex-row-reverse sm:flex-row">
                    {activeTab === 1 && course?.purchased && (
                      <button
                        className="bg-primary text-white px-4 md:px-8 py-2 text-sm font-semibold rounded-xl w-fit whitespace-nowrap"
                        onClick={() =>
                          router.push(
                            `/purchased-courses/${course?.razorpay_order_id}/${course?.order_id}`
                          )
                        }
                      >
                        Access Course
                      </button>
                    )}

                    <div className="text-[#00000080] text-sm flex items-center gap-1">
                      {course?.review !== false ? (
                        <div
                          className="cursor-pointer flex items-center gap-1  text-xs sm:text-sm"
                          onClick={() => {
                            showModalFun(course?.course_id);
                          }}
                        >
                          <p className="hidden sm:block"> Your Rating :</p>
                          <p className="block sm:hidden"> Rating :</p>

                          <StarRating value={course?.review?.rating} />
                        </div>
                      ) : (
                        <div
                          className="cursor-pointer flex items-center gap-1  text-xs sm:text-sm"
                          onClick={() => {
                            showModalFun(course?.course_id);
                          }}
                        >
                          <p className="hidden sm:block"> Rate Course:</p>
                          <p className="block sm:hidden"> Course :</p>
                          <StarRating value={0} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
