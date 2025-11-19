import { Rate } from "antd";
import { IoIosStar, IoMdArrowRoundForward } from "react-icons/io";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  useTestSeriesCourseDetailsReviews,
  useTestSeriesCourseReviewSubmit,
} from "@/services/api";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import StarRating from "@/components/shared/StarRating";

interface Review {
  id: number;
  exam_series: number;
  user: string;
  rating: number;
  comment: string;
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
export default function TestSeriesCourseDetailReview({
  testSeriesSlug,
  purchased,
  examseries_slug,
  review,
}: any) {
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [rating_value, setRatingValue] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [charCount, setCharCount] = useState(200);
  const submitReview = useTestSeriesCourseReviewSubmit();
  const queryClient = useQueryClient();

  const { data, isLoading, error } =
    useTestSeriesCourseDetailsReviews(testSeriesSlug);

  if (isLoading) {
    return <div className="text-center py-4">Loading reviews...</div>;
  }

  // if (error) {
  //   return (
  //     <div className="text-center py-4 text-red-500">Error loading reviews</div>
  //   );
  // }

  const reviews = data?.reviews || [];
  const averageRating = data?.average_rating || 0;
  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);
  const count = data?.total_reviews || 0;
  const totalPages = Math.ceil(count / pageSize);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
  };

  const calculateRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((review: Review) => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const ratingDistribution = calculateRatingDistribution();

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length > 200) {
      return;
    }
    const text = e.target.value;
    setReviewText(text);
    setCharCount(200 - text.length);
  };

  const handleReviewSubmit = async () => {
    try {
      const newsetRatingOfCourse = {
        rating: rating_value,
        review: reviewText,
        examseries_slug: examseries_slug,
      };
      const response = await submitReview.mutateAsync(newsetRatingOfCourse);
      if (response) {
        toast.success("Rating submitted successfully");
        setRatingValue(0);
        setReviewText("");
        setCharCount(200);
        queryClient.invalidateQueries({
          queryKey: ["testSeriesCourseDetails"],
        });
        queryClient.invalidateQueries({
          queryKey: ["testSeriesCourseDetailsReviews"],
        });
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed to send Review. Please try again."
      );
    }
  };
  return (
    <div>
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
            {/* <Rate
              disabled
              allowHalf
              defaultValue={averageRating || 0}
              style={{ fontSize: 16 }}
            /> */}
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
            <p className="text-xs sm:text-sm text-[#00000066] mt-1 text-right">
              {charCount} characters left
            </p>
          </div>

          <button
            onClick={handleReviewSubmit}
            disabled={!rating_value}
            className="w-fit px-6 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-primary text-white"
          >
            Submit Review
          </button>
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
              {/* <div className="w-6 h-6 sm:w-16 sm:h-16 rounded-full overflow-hidden">
                <img
                  src="/static/coursedetail/default-user.webp"
                  alt={review.user || "User"}
                  className="w-full h-full object-cover"
                />
              </div> */}
              <div
                className="w-10 h-10 sm:w-16 sm:h-16 rounded-full overflow-hidden flex items-center justify-center"
                style={{
                  backgroundColor: getColorFromName(review.user),
                  color: "#FFFFFF",
                }}
              >
                <span className="text-sm sm:text-xl font-semibold">
                  {getAvatarFromName(review.user)}
                </span>
              </div>
            </div>
            <div className="w-full">
              <div className="flex md:flex-nowrap flex-wrap gap-2 justify-between sm:items-center">
                <p className="text-base sm:text-xl font-semibold w-full">
                  {review.user}
                </p>
                <div className="flex gap-1 items-center text-sm text-[#00000066] flex-wrap w-full sm:w-auto flex-shrink-0 self-end">
                  {/* <Rate
                    disabled
                    allowHalf
                    defaultValue={review.rating}
                    style={{ fontSize: 16 }}
                  /> */}
                  <StarRating value={averageRating || 0} />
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
