"use client";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Rate, Modal } from "antd";
import { CalenderIcon } from "@/public/assets/SvgIcons";
import { toast } from "sonner";
import StarRating from "@/components/shared/StarRating";
import { IoClose } from "react-icons/io5";
import {
  useProfileMyExams,
  useTestSeriesCourseReviewSubmit,
} from "@/services/api";
import { useRouter } from "next/navigation";

interface Course {
  course_id: string;
  course_name: string;
  course_thumbnail: string;
  main_category: string;
  main_category_name: string;
  total_progress: number;
  order_id: string;
  purchase_id: string;
  start_date: string;
  end_date: string;
  review?: {
    rating: number;
    comment: string;
  };
  slug?: string; // Add this if available in the API
  purchased_id?: string;
}

interface ApiCourse {
  id: string;
  name: string;
  thumbnail_image: string;
  main_category: number;
  main_category_name: string;
  start_date: string;
  end_date: string;
  rating: number | null;
  review?: {
    rating: number;
    comment: string;
  };
  total_progress?: number;
  order_id?: string;
  slug?: string; // Add this if available in the API
  purchased_id?: string;
}

const transformCourseData = (apiCourse: ApiCourse): Course => {
  return {
    course_id: apiCourse.id,
    course_name: apiCourse.name,
    course_thumbnail: apiCourse.thumbnail_image,
    main_category: apiCourse.main_category.toString(),
    main_category_name: apiCourse.main_category_name,
    total_progress: apiCourse.total_progress || 0,
    order_id: apiCourse.order_id || "",
    purchase_id: apiCourse.purchased_id || "",
    start_date: apiCourse.start_date,
    end_date: apiCourse.end_date,
    review: apiCourse.review
      ? { rating: apiCourse.review.rating, comment: apiCourse.review.comment }
      : undefined,
    slug: apiCourse.slug,
    purchased_id: apiCourse.purchased_id,
  };
};

export default function MyExams() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(1);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [reviewScreenData, setReviewScreenData] = useState<Course | null>(null);
  const [ratingOfCourse, setRatingOfCourse] = useState({
    rating: 0,
    comment: "",
    slug: "",
  });

  // Add refetch here
  const { data: examsData, isLoading, refetch } = useProfileMyExams();
  const { mutateAsync: submitReview } = useTestSeriesCourseReviewSubmit();

  const inProgressCourses =
    examsData?.inprogress.map(transformCourseData) || [];
  const completedCourses = examsData?.completed.map(transformCourseData) || [];
  console.log(inProgressCourses, "inProgressCourses");

  const handleClose = () => {
    setIsRatingModalOpen(false);
    setRatingOfCourse({ rating: 0, comment: "", slug: "" });
  };

  const showModalFun = (courseId: string) => {
    const filteredData = (
      activeTab === 1 ? inProgressCourses : completedCourses
    ).find((courseData: Course) => courseData.course_id === courseId);
    console.log(filteredData, "filteredData");

    if (filteredData) {
      setReviewScreenData(filteredData);
      setRatingOfCourse({
        rating: filteredData.review?.rating || 0,
        comment: filteredData.review?.comment || "",
        slug: filteredData.slug || "",
      });
      setIsRatingModalOpen(true);
    }
  };

  const setRatingOfCourseFun = (value: any, type: string) => {
    setRatingOfCourse((prevState) => ({ ...prevState, [type]: value }));
  };

  const submitRatingOfCourseFun = async () => {
    if (!reviewScreenData?.slug) return;

    try {
      await submitReview({
        examseries_slug: reviewScreenData.slug,
        rating: ratingOfCourse.rating,
        review: ratingOfCourse.comment,
      });
      toast.success("Rating submitted successfully");
      handleClose();
      refetch(); // Refetch the data to update the UI
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed to send Review. Please try again."
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        Loading...
      </div>
    );
  }

  const coursesToDisplay =
    activeTab === 1 ? inProgressCourses : completedCourses;

  return (
    <div>
      <Modal
        open={isRatingModalOpen}
        onCancel={handleClose}
        width={720}
        footer={null}
        closable={false}
        centered
        destroyOnHidden
      >
        <div>
          <div className="flex justify-between items-center font-semibold">
            <p className="text-2xl">Give Rating</p>
            <p className="text-sm cursor-pointer" onClick={handleClose}>
              <IoClose size={20} />
            </p>
          </div>
          <div className="grid grid-cols-4 w-full gap-4 mt-4">
            <div className="col-span-1">
              <div className="rounded-xl overflow-hidden bg-black h-20 w-full">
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
                  {reviewScreenData?.start_date} to {reviewScreenData?.end_date}
                </div>
              </div>
            </div>
          </div>
          <p className="text-base font-semibold mt-3">Give your rating</p>
          <div className="cursor-pointer mt-2">
            <Rate
              defaultValue={reviewScreenData?.review?.rating || 0}
              value={ratingOfCourse.rating}
              style={{ fontSize: 24 }}
              onChange={(value) => setRatingOfCourseFun(value, "rating")}
            />
          </div>
          <div className="mt-5">
            <p className="text-base font-semibold mt-4 mb-2">Feedback</p>
            <textarea
              className="w-full rounded-md border-[1px] h-20 p-2"
              placeholder="Write Something"
              value={ratingOfCourse.comment}
              onChange={(e) => setRatingOfCourseFun(e.target.value, "comment")}
            />
            <button
              className="bg-primary text-white px-4 py-3 text-sm font-semibold rounded-md w-full mt-2"
              onClick={submitRatingOfCourseFun}
            >
              Submit Rating
            </button>
          </div>
        </div>
      </Modal>
      <p className="text-xl sm:text-2xl font-semibold"></p>
      <div className="flex my-4 gap-4 flex-wrap">
        <div
          className={`${
            activeTab === 1
              ? "bg-primary text-white"
              : "bg-[#EFEFF2] text-black"
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => setActiveTab(1)}
        >
          In Progress
        </div>
        <div
          className={`${
            activeTab === 2
              ? "bg-primary text-white"
              : "bg-[#EFEFF2] text-black"
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => setActiveTab(2)}
        >
          Completed
        </div>
      </div>
      <div className="mt-10">
        {coursesToDisplay.length > 0 ? (
          coursesToDisplay.map((course: Course) => (
            <div
              key={course.course_id}
              className="flex flex-col md:flex-row gap-4 my-4 rounded-lg bg-white p-3 border-[#0000001a] border-[1px] overflow-hidden"
            >
              <div className="grid grid-cols-12 w-full gap-4">
                <div className="col-span-12 sm:col-span-5">
                  <div className="rounded-xl overflow-hidden w-full h-full">
                    <img
                      src={course.course_thumbnail}
                      className="w-full h-full object-cover"
                      alt={course.course_name}
                    />
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-7 flex flex-col gap-3">
                  <div className="flex justify-between items-center flex-wrap">
                    <p className="text-base font-semibold">
                      {course.course_name}
                    </p>
                    <p className="text-xs hidden md:block">
                      Purchase id:
                      <span className="font-semibold">
                        {" "}
                        #{course?.order_id}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal w-fit">
                      {course.main_category_name}
                    </div>
                    <p className="text-xs block md:hidden">
                      Purchase id:
                      <span className="font-semibold">
                        {" "}
                        #{course?.order_id}
                      </span>
                    </p>
                  </div>
                  <div>
                    <div className="flex gap-2 items-center">
                      <Progress value={course.total_progress} />
                      <div className="w-12 font-semibold text-end">
                        {course.total_progress}%
                      </div>
                    </div>
                    {activeTab === 1 ? (
                      <p className="text-green-600 text-sm">In Progress</p>
                    ) : (
                      <p className="text-green-600 text-sm">Completed</p>
                    )}
                  </div>
                  <div className="w-full flex justify-between mt-2 gap-4">
                    <button
                      className="bg-primary text-white px-4 md:px-8 py-2 text-sm font-semibold rounded-xl w-fit whitespace-nowrap"
                      onClick={() =>
                        router.push(
                          `/purchased-test-series?razorpay_orderId=${course?.purchase_id}&orderId=${course?.order_id}`
                        )
                      }
                    >
                      Access Course
                    </button>

                    <div className="text-[#00000080] text-sm flex items-center gap-1 ml-auto">
                      {course.review ? (
                        <div
                          className="cursor-pointer flex items-center gap-1 flex-wrap"
                          onClick={() => showModalFun(course.course_id)}
                        >
                          Your Rating:{" "}
                          <StarRating value={course.review.rating} />
                        </div>
                      ) : (
                        <div
                          className="cursor-pointer flex items-center gap-1 flex-wrap"
                          onClick={() => showModalFun(course.course_id)}
                        >
                          Rate Course: <StarRating value={0} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-500 my-20 md:my-20 flex flex-col items-center gap-6">
            <div className="w-56 md:w-64">
              <img
                src="/assets/nodata/no-data-1.webp"
                alt="No Data"
                className="w-full h-full"
              />
            </div>
            No Exams found.
          </div>
        )}
      </div>
    </div>
  );
}
