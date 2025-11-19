import { IoIosStar } from "react-icons/io";
import { Rate } from "antd";
import { Progress } from "@/components/ui/progress";
import StarRating from "@/components/shared/StarRating";
import { useState } from "react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useMyOrdersReview } from "@/services/api";

const getAvatarFromName = (name: string) => {
  const names = name.split(" ");
  const firstLetter = names[0]?.charAt(0) || "";
  const lastLetter = names[names.length - 1]?.charAt(0) || "";
  return `${firstLetter}${lastLetter}`.toUpperCase();
};

const getColorFromName = (name: string) => {
  // Simple hash function to convert name to color
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const colors = ["#b9f3c3", "#9dadf4", "#fbc8c8", "#f9bede", "#c3feff"];
  return colors[Math.abs(hash) % colors.length];
};

interface Review {
  visitor_name: string;
  rating: number;
  comment: string;
}

interface RatingDistribution {
  star: number;
  count: number;
  rating: number;
  percentage: number;
}

interface PrdDetailData {
  average_rating: number;
  review_count: number;
  can_review: boolean;
  checkout_order_detail_id: string;
  rating_distribution: RatingDistribution[];
}

interface ReviewData {
  results: Review[];
}
interface ProductDetailSectionTwoProps {
  reviewData: ReviewData;
  prdDetailData: PrdDetailData;
}

export default function ProductDetailSectionTwo({
  reviewData,
  prdDetailData,
}: ProductDetailSectionTwoProps) {
  const queryClient = useQueryClient();

  const submitReview = useMyOrdersReview();

  const [rating_value, setRatingValue] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [charCount, setCharCount] = useState(200);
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
      const newsetRatingOfPrd = {
        rating: rating_value,
        comment: reviewText,
        order_detail_id: Number(prdDetailData.checkout_order_detail_id),
      };
      const response = await submitReview.mutateAsync(newsetRatingOfPrd);
      if (response) {
        toast.success("Rating submitted successfully");
        setRatingValue(0);
        setReviewText("");
        setCharCount(200);
        queryClient.invalidateQueries({ queryKey: ["productDetail"] });
        queryClient.invalidateQueries({ queryKey: ["productDetailReview"] });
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
        className="flex gap-4 mt-10 rounded-3xl p-6 mb-8"
        style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
      >
        <div
          className="flex gap-2 rounded-3xl p-4 flex-col justify-center items-center"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          <p className="text-5xl font-semibold">
            {prdDetailData?.average_rating}
          </p>
          <div className="w-fit whitespace-nowrap">
            {/* <Rate
              disabled
              allowHalf
              defaultValue={prdDetailData?.average_rating}
              style={{ fontSize: 16 }}
            /> */}
            <StarRating value={prdDetailData?.average_rating} />
          </div>
          <p className="text-sm">{prdDetailData?.review_count} Reviews</p>
        </div>
        <div className="flex flex-col gap-2 w-full">
          {prdDetailData?.rating_distribution?.map((star, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <p className="flex items-center gap-1">
                {star?.rating} <IoIosStar className="text-[#FFD738]" />
              </p>
              <Progress
                value={star?.percentage}
                className="h-1 flex-1 bg-secondary [&>div]:bg-[#FFD738]"
              />
              <p className="px-2 text-[#000000B2]">{star?.count}</p>
            </div>
          ))}
        </div>
      </div>
      {prdDetailData?.can_review && (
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
        {reviewData?.results?.length === 0 ? (
          <div>No Reviews</div>
        ) : (
          reviewData?.results?.map((review, index) => (
            <div
              key={index}
              className="flex gap-4 mt-4 rounded-3xl p-4"
              style={{
                boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
              }}
            >
              <div className="w-fit">
                <div
                  className="w-6 h-6 sm:w-16 sm:h-16 rounded-full overflow-hidden flex items-center justify-center"
                  style={{
                    backgroundColor: getColorFromName(review.visitor_name),
                    color: "#FFFFFF",
                  }}
                >
                  <span className="text-sm sm:text-xl font-semibold">
                    {getAvatarFromName(review.visitor_name)}
                  </span>
                </div>
              </div>
              <div className="w-full">
                <div className="flex md:flex-nowrap flex-wrap gap-2 justify-between sm:items-center">
                  <p className="text-base sm:text-xl font-semibold w-full">
                    {review?.visitor_name}
                  </p>
                  <div className="flex gap-1 items-center text-sm text-[#00000066] flex-wrap w-full sm:w-auto flex-shrink-0 self-end">
                    <Rate
                      disabled
                      allowHalf
                      defaultValue={review?.rating}
                      style={{ fontSize: 16 }}
                    />
                    <p className="ml-2">({review?.rating} Rating)</p>
                  </div>
                </div>
                <p className="text-[#595959] text-sm mt-2">{review?.comment}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* {!showAll && reviews.length > 3 && (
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
      )} */}
    </div>
  );
}
