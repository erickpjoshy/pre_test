import { Rate } from "antd";
import { IoIosStar, IoMdArrowRoundForward } from "react-icons/io";
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import {
  useCourseReviewSubmit,
  useReviews,
  useInstructorReviewSubmit,
} from "@/services/api";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { toast } from "sonner";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { FcCheckmark } from "react-icons/fc";
import { useQueryClient } from "@tanstack/react-query";
import StarRating from "@/components/shared/StarRating";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode, Mousewheel } from "swiper/modules";
import { Modal } from "antd";

interface Instructor {
  profile_picture: string;
  name: string;
  subjects: string[];
  average_rating: number;
  description: string;
  facebook?: string;
  linkedin?: string;
  youtube?: string;
  id: number;
  review?:
    | {
        rating: number;
        comment: string;
      }
    | boolean;
}

interface CourseDetailReviewProps {
  purchased: boolean;
  course_slug: string;
  averageRating?: number;
  order_id: string;
  instructors: Instructor[];
  review?: any;
}

interface Review {
  user_name: string;
  course_name: string;
  rating: number;
  comment: string;
  created: string;
  profile_picture: string | null;
}

interface ReviewResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Review[];
}

interface ReviewsData {
  data?: ReviewResponse | null;
  isLoading: boolean;
  error: any;
}

const getAvatarFromName = (name: string) => {
  const names = name.split(" ");
  const firstLetter = names[0]?.charAt(0) || "";
  const lastLetter = names[names.length - 1]?.charAt(0) || "";
  return `${firstLetter}${lastLetter}`.toUpperCase();
};

const getColorFromName = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const colors = ["#b9f3c3", "#9dadf4", "#fbc8c8", "#f9bede", "#c3feff"];
  return colors[Math.abs(hash) % colors.length];
};

export default function CourseDetailReview({
  purchased,
  averageRating,
  course_slug,
  order_id,
  instructors,
  review,
}: CourseDetailReviewProps) {
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  console.log(review, "review");

  const [isMentorRatingOpen, setIsMentorRatingOpen] = useState(false);
  const [selectedInstructor, setSelectedInstructor] =
    useState<Instructor | null>(null);
  const [mentorRating, setMentorRating] = useState({
    rating: 0,
    comment: "",
    order_id: "",
    instructor_id: 0,
  });
  useEffect(() => {
    if (review) {
      setRatingValue(review.rating || 0);
      setReviewText(review.comment || "");
    }
  }, [review]);
  const [rating_value, setRatingValue] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const { data, isLoading, error }: ReviewsData = useReviews(
    course_slug,
    page,
    pageSize
  );
  const coursereviewsubmit = useCourseReviewSubmit();
  const instructorreviewsubmit = useInstructorReviewSubmit();
  const queryClient = useQueryClient();

  if (isLoading) {
    return <div className="text-center py-4">Loading reviews...</div>;
  }

  // if (error) {
  //   return (
  //     <div className="text-center py-4 text-red-500">Error loading reviews</div>
  //   );
  // }

  const reviews = data?.results || [];
  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);
  const count = data?.count || 0;
  const totalPages = Math.ceil(count / pageSize);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
  };

  const calculateRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((review) => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const ratingDistribution = calculateRatingDistribution();

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setReviewText(text);
  };

  const handleReviewSubmit = async () => {
    try {
      const newsetRatingOfCourse = {
        rating: rating_value,
        comment: reviewText,
        order_id: order_id,
      };
      const response = await coursereviewsubmit.mutateAsync(
        newsetRatingOfCourse
      );
      if (response) {
        toast.success("Rating submitted successfully");
        setRatingValue(0);
        setReviewText("");
        queryClient.invalidateQueries({ queryKey: ["courseDetails"] });
        queryClient.invalidateQueries({ queryKey: ["reviews"] });
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed to send Review. Please try again."
      );
    }
  };

  const openMentorRating = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setMentorRating({
      rating:
        typeof instructor.review !== "boolean"
          ? instructor.review?.rating || 0
          : 0,
      comment:
        typeof instructor.review !== "boolean"
          ? instructor.review?.comment || ""
          : "",
      order_id: order_id,
      instructor_id: instructor.id,
    });
    setIsMentorRatingOpen(true);
  };

  const handleMentorRatingChange = (value: any, type: string) => {
    setMentorRating((prevState) => ({ ...prevState, [type]: value }));
  };

  const submitMentorRating = async () => {
    try {
      const response = await instructorreviewsubmit.mutateAsync(mentorRating);
      if (response) {
        toast.success("Instructor Rating submitted successfully");
        setIsMentorRatingOpen(false);
        queryClient.invalidateQueries({ queryKey: ["courseDetails"] });
        queryClient.invalidateQueries({ queryKey: ["reviews"] });
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed to send instructor review. Please try again."
      );
    }
  };

  return (
    <div>
      {/* Mentor Rating Modal */}
      <Modal
        open={isMentorRatingOpen}
        onCancel={() => setIsMentorRatingOpen(false)}
        width={720}
        footer={null}
        closable={false}
        centered
        destroyOnHidden
      >
        <div>
          <p className="text-xl font-semibold text-center mt-2">
            Rate your mentor
          </p>
          <div className="flex justify-center flex-col items-center gap-4">
            <div className="rounded-full overflow-hidden bg-black h-28 w-28 mt-4">
              <img
                src={selectedInstructor?.profile_picture}
                className="w-full h-full object-cover"
                alt={selectedInstructor?.name}
              />
            </div>

            <Rate
              value={mentorRating.rating}
              onChange={(value) => {
                handleMentorRatingChange(value, "rating");
              }}
              style={{ fontSize: 24 }}
            />
            <p className="text-base font-semibold mt-4 mb-2">Feedback</p>
            <textarea
              className="w-full rounded-md border-[1px] h-20 p-2"
              placeholder="Write Something"
              onChange={(e) => {
                handleMentorRatingChange(e.target.value, "comment");
              }}
              value={mentorRating.comment}
            />
            <button
              className="bg-primary text-white px-4 py-3 text-sm font-semibold rounded-md w-full mt-2"
              onClick={submitMentorRating}
            >
              Submit Rating
            </button>
          </div>
        </div>
      </Modal>

      <div
        className="flex gap-4 mt-4 rounded-3xl p-6 mb-8"
        style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
      >
        <div
          className="flex gap-2 rounded-3xl p-4 flex-col justify-center items-center"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          <p className="text-5xl font-semibold">{averageRating || 0}</p>
          <div className="w-fit whitespace-nowrap">
            <StarRating value={averageRating || 0} />
          </div>
          <p className="text-sm">{count} Ratings</p>
        </div>
        <div className="flex flex-col gap-2 w-full">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-2 text-sm">
              <p className="flex items-center gap-1">
                {star} <IoIosStar className="text-[#FFD738]" />
              </p>
              <Progress
                value={
                  reviews.length > 0
                    ? (ratingDistribution[
                        star as keyof typeof ratingDistribution
                      ] /
                        reviews.length) *
                      100
                    : 0
                }
                className="h-1 flex-1 bg-secondary [&>div]:bg-[#FFD738]"
              />
              <p className="px-2 text-[#000000B2]">
                {ratingDistribution[star as keyof typeof ratingDistribution]}
              </p>
            </div>
          ))}
        </div>
      </div>
      {purchased && !review && (
        <div
          className="space-y-4 mt-8 p-6 rounded-3xl mb-8"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          <div className="text-sm sm:text-base font-semibold mb-4 text-black">
            Rate Course
          </div>

          <div className="mb-4">
            <p className="text-xs sm:text-sm font-medium mb-3">
              Write Your Review
            </p>

            <Rate
              value={rating_value}
              onChange={setRatingValue}
              style={{ fontSize: 18 }}
            />

            <textarea
              placeholder="Write your Review"
              value={reviewText}
              onChange={handleTextChange}
              className="border-[1px] bordere-[#00000033] w-full rounded-lg p-3 text-xs sm:text-sm h-24 mt-4 "
            />
          </div>
          <div className="mt-5">
            {(instructors ?? []).length > 0 && (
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
                  {instructors?.map((instructor) => (
                    <SwiperSlide key={instructor.id}>
                      <div className="flex justify-center w-full flex-col items-center">
                        <div
                          className="w-16 h-16 rounded-full overflow-hidden cursor-pointer"
                          onClick={() => openMentorRating(instructor)}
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
                          typeof instructor.review !== "boolean" && (
                            <div className="flex items-center gap-1">
                              <MdOutlineStarPurple500
                                color={"#FFD738"}
                                size={16}
                              />
                              <p className="text-sm line-clamp-1 text-ellipsis">
                                {(instructor.review as Review).rating}{" "}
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

            <button
              onClick={handleReviewSubmit}
              disabled={!rating_value}
              className="w-fit px-6 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-primary text-white"
            >
              Submit Review
            </button>
          </div>
        </div>
      )}
      <div className="space-y-4">
        {displayedReviews.map((review: Review, index: number) => (
          <div
            key={index}
            className="flex gap-4 mt-4 rounded-3xl p-4"
            style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
          >
            <div className="w-fit">
              <div
                className="w-10 h-10 sm:w-16 sm:h-16 rounded-full overflow-hidden flex items-center justify-center"
                style={{
                  backgroundColor: getColorFromName(review.user_name),
                  color: "#FFFFFF",
                }}
              >
                <span className="text-sm sm:text-xl font-semibold">
                  {getAvatarFromName(review.user_name)}
                </span>
              </div>
            </div>
            <div className="w-full">
              <div className="flex md:flex-nowrap flex-wrap gap-2 justify-between sm:items-center">
                <p className="text-base sm:text-xl font-semibold w-full">
                  {review.user_name}
                </p>
                <div className="flex gap-1 items-center text-sm text-[#00000066] flex-wrap w-full sm:w-auto flex-shrink-0 self-end">
                  <StarRating value={review.rating || 0} />
                  <p className="ml-2">({review.rating} Rating)</p>
                </div>
              </div>
              <p className="text-[#595959] text-sm mt-2">{review.comment}</p>
            </div>
          </div>
        ))}
      </div>

      {!showAll && reviews.length > 3 && (
        <button
          className="mt-4 text-primary flex items-center gap-2"
          onClick={() => setShowAll(true)}
        >
          Show All Reviews <IoMdArrowRoundForward />
        </button>
      )}

      {count > 0 && (
        <Pagination className="flex justify-start mt-4 text-primary">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious onClick={() => handlePageChange(page - 1)} />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => (
              <PaginationItem key={i + 1}>
                <PaginationLink
                  onClick={() => handlePageChange(i + 1)}
                  isActive={i + 1 === page}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext onClick={() => handlePageChange(page + 1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
