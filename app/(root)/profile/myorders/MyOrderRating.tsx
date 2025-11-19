import { useMyOrdersReview } from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { Modal } from "antd";
import { Rate } from "antd";
import { useEffect, useState } from "react";
// Adjust the import path accordingly

interface MyOrderRatingProps {
  isProductRatingModalOpen: boolean;
  handleClose: () => void;
  ratingdeatils: any;
}

export default function MyOrderRating({
  isProductRatingModalOpen,
  handleClose,
  ratingdeatils,
}: MyOrderRatingProps) {
  const [ratingOfCourse, setRatingOfCourse] = useState({
    comment: "",
    rating: 0,
    order_detail_id: 0, // Initialize as a number
  });

  const { mutate: submitReview } = useMyOrdersReview();
  const queryClient = useQueryClient();
  useEffect(() => {
    setRatingOfCourse({
      ...ratingOfCourse,
      rating: ratingdeatils?.rating || 0,
      comment: ratingdeatils?.comment || "",
      order_detail_id: ratingdeatils?.id || 0, // Ensure it's a number
    });
  }, [ratingdeatils]);

  const setRatingOfCourseFun = (value: any, key: string) => {
    setRatingOfCourse({ ...ratingOfCourse, [key]: value });
  };

  const handleSubmitRating = () => {
    // Ensure order_detail_id is a number before submitting
    const reviewData = {
      ...ratingOfCourse,
      order_detail_id: Number(ratingOfCourse.order_detail_id),
    };

    submitReview(reviewData, {
      onSuccess: () => {
        handleClose(); // Close the modal
        queryClient.invalidateQueries({ queryKey: ["userOrderList"] });
        setRatingOfCourse({ comment: "", rating: 0, order_detail_id: 0 }); // Reset the state
      },
      onError: (error) => {
        // Handle error (e.g., show an error message)
        console.error("Error submitting review:", error);
      },
    });
  };

  return (
    <div>
      <Modal
        open={isProductRatingModalOpen}
        onCancel={handleClose}
        width={720}
        footer={null}
        closable={false}
        centered
        className=""
        destroyOnHidden
      >
        <div>
          <div className="">
            <div className="flex justify-between items-center font-semibold">
              <p className="text-2xl">Give Rating</p>
              <p className="text-sm cursor-pointer" onClick={handleClose}>
                Close
              </p>
            </div>
            <div className="grid grid-cols-6 w-full gap-4 mt-4">
              <div className="col-span-1">
                <div className="rounded-xl overflow-hidden bg-black h-20 w-full ">
                  <img
                    src={ratingdeatils?.product_image}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-col justify-center">
              <p className="text-base font-medium mb-1 ">
                {ratingdeatils?.product_name}
              </p>
              <p className="text-xs">
                <span className="text-[#00000080] ">Quantity :</span>{" "}
                <span>{ratingdeatils?.quantity} Nos</span>
              </p>
            </div>
            <p className="text-base font-semibold mt-8">Rate Product</p>
            <div className="cursor-pointer mt-4">
              <Rate
                defaultValue={ratingOfCourse?.rating}
                style={{ fontSize: 24 }}
                onChange={(value) => {
                  setRatingOfCourseFun(value, "rating");
                }}
              />
            </div>

            <div className="mt-5">
              <p className="text-base font-semibold mt-4 mb-2">Feedback</p>
              <textarea
                className="w-full rounded-md border-[1px] h-20 p-2"
                placeholder="Write Something"
                value={ratingOfCourse?.comment}
                onChange={(e) => {
                  setRatingOfCourseFun(e.target.value, "comment");
                }}
              />
              <button
                className="bg-primary text-white px-4 py-3 text-sm font-semibold rounded-md w-full mt-2"
                onClick={handleSubmitRating}
                // disabled={isLoading}
              >
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
