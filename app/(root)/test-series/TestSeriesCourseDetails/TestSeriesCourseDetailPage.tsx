"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { MdOutlineTranslate } from "react-icons/md";
import { IoIosStar } from "react-icons/io";
import { CalenderIcon, ExamIcon } from "@/public/assets/SvgIcons";
import { useRef, useState } from "react";
import { FaLink, FaFacebookF } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import TestSeriesCourseDetailOverView from "./TestSeriesCourseDetailOverView";
import TestSeriesCourseDetailReview from "./TestSeriesCourseDetailReview";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { useNavigate } from "react-router-dom";
import {
  useGetExamCoupon,
  useGetProfileDetails,
  usePurchaseExam,
  useTestSeriesCourseDetails,
  useUpdateBookingStatusOfPurchaseExam,
} from "@/services/api";
import { RWebShare } from "react-web-share";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { Skeleton } from "@/components/ui/skeleton";
import TestSeriesDetailExams from "./TestSeriesDetailExams";
import TestSeriesCourseDetailFaq from "./TestSeriesCourseDetailFaq";
import { FaXTwitter } from "react-icons/fa6";
import { toast } from "sonner";
import { handlePay } from "@/components/payment/RazorPay";
import TestSeriesCoupon from "./TestSeriesCoupon";
import { Coupon } from "@/types/interfaces";
import { useRouter } from "next/navigation";

interface CourseDetails {
  name: string;
  language: { id: string; name: string }[];
  main_category_name: string;
  start_date: string;
  end_date: string;
  mrp: number;
  sale_price: number;
  thumbnail_image: string;
  about: string;
  average_rating: number;
  exam_count: number;
  exam_series_what_you_will_get: string[];
  exam_series_exams: any[];
  exam_series_faqs: any[];
  purchased: boolean;
  order: string;
  slug: string;
  free_exam_series: boolean;
  review: boolean;
  purchase_id: string;
  order_id: string;
}

export default function TestSeriesCourseDetailPage({
  testSeriesSlug,
}: {
  testSeriesSlug: string;
}) {
  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();
  const router = useRouter();
  const [modal2OpenState, setModal2Open] = useState(false);
  const tags = ["Overview", "Reviews", "Exams", "FAQ's"];
  const [active, setActive] = useState(0);
  const swiperRef = useRef(null);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const { data: profileData } = useGetProfileDetails();
  const {
    data: courseDetailsData,
    isLoading,
    isError,
  } = useTestSeriesCourseDetails(testSeriesSlug || "");
  const { data: examCoupons } = useGetExamCoupon(testSeriesSlug || "");
  const courseDetails = courseDetailsData?.data as CourseDetails;

  const discountAmount = appliedCoupon?.discount_amount || 0;
  const totalAmount = courseDetails?.sale_price - discountAmount;
  const CourseDetailSkeleton = () => {
    return (
      <div className="container mx-auto px-4">
        <p className="text-4xl font-medium mb-4">Test Series Details</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Test Series", path: "/test-series" },
            {
              name: `${courseDetails?.name}`,
              path: `/test-series/${testSeriesSlug}`,
            },
          ]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 mt-6">
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Skeleton className="h-64 w-full rounded-3xl" />
            <Skeleton className="h-8 w-3/4 rounded-lg" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <Skeleton className="h-4 w-1/2 rounded-lg" />
            <Skeleton className="h-12 w-full rounded-lg" />
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <Skeleton className="h-48 w-full rounded-xl" />
              <div className="my-6 p-4 rounded-xl bg-white">
                <Skeleton className="h-6 w-1/2 rounded-lg" />
                <Skeleton className="h-8 w-3/4 rounded-lg mt-2" />
              </div>
              <Skeleton className="h-12 w-full rounded-xl" />
              <div className="space-y-4 mt-6">
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
              </div>
              <div className="mt-8">
                <Skeleton className="h-6 w-1/2 rounded-lg" />
                <div className="flex gap-3 justify-center mt-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const shareData = {
    title: courseDetails?.name || "",
    text: `Check out this course: ${courseDetails?.name || ""}`,
    url: window.location.href,
  };

  const { mutate: purchaseExam, isPending } = usePurchaseExam();
  const { mutate: updateBookingStatusOfpurchaseExam } =
    useUpdateBookingStatusOfPurchaseExam();
  // const handleProceedToBuy = () => {
  //   if (isAuthenticated()) {
  //     purchaseExam(testSeriesSlug || '', {
  //       onSuccess: () => {
  //         navigate(`/test-series/course-payment/success/${testSeriesSlug}`);
  //       },
  //       onError: error => {
  //         console.error('Purchase failed:', error);
  //       },
  //     });
  //   } else {
  //     toggleLoginModal();
  //   }
  // };

  const handlePaymentSuccess = (razorpay_order_id: string) => {
    // Call the mutation to update booking status
    updateBookingStatusOfpurchaseExam(razorpay_order_id, {
      onSuccess: () => {
        router.push(
          `/test-series/course-payment/success?razorpay_order_id=${razorpay_order_id}`
        );
      },
      onError: (error) => {
        console.error("Error updating booking status:", error);
        toast.error("Failed to update booking status. Please try again.");
      },
    });
  };
  const handleProceedToBuy = () => {
    if (isAuthenticated()) {
      purchaseExam(
        {
          exam_series_slug: testSeriesSlug || "",
          coupon_id: appliedCoupon?.id || null,
        },
        {
          onSuccess: (response) => {
            const { final_amount } = response;
            const { razorpay_order_id } = response;
            const { order_id } = response;
            const userDetails = {
              name: profileData?.user?.name,
              phone: profileData?.user?.phone_number,
            };
            if (courseDetails?.free_exam_series) {
              router.push(
                `/test-series/course-payment/success?order_id=${order_id}`
              );
            } else {
              handlePay(
                final_amount,
                razorpay_order_id,
                setModal2Open,
                userDetails,
                handlePaymentSuccess
              );
            }
          },
          onError: (error: any) => {
            console.error("Error placing order:", error);
            if (error?.response?.data?.error) {
              toast.error(error?.response?.data.error);
            } else {
              toast.error(
                "An unexpected error occurred while placing the order."
              );
            }
          },
        }
      );
    } else {
      toggleLoginModal();
    }
  };
  console.log(modal2OpenState);
  if (isLoading) {
    return <CourseDetailSkeleton />;
  }

  if (isError || !courseDetails) {
    return (
      <div className="text-center h-[80vh] flex items-center justify-center">
        <p>Something went wrong, please try again!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <p className="text-3xl md:text-4xl font-medium mb-4">
        Test Series Details
      </p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Test Series", path: "/test-series" },
          {
            name: `${courseDetails.name}`,
            path: `/test-series/${testSeriesSlug}`,
          },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 mt-6">
        {/* Main Content */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl w-full h-[12rem] md:h-[22rem]">
            <img
              src={courseDetails.thumbnail_image}
              className="w-full h-full object-cover"
              alt={courseDetails.name}
            />
          </div>
          <p className="text-2xl font-semibold">{courseDetails.name}</p>

          <div className="flex flex-wrap gap-2">
            <div className="rounded-full h-fit w-fit px-4 py-1 bg-[#EFEFF2] text-xs font-normal whitespace-nowrap">
              {courseDetails.main_category_name}
            </div>
            <div className="flex gap-2 flex-wrap">
              {courseDetails.language?.map((lang) => (
                <div
                  className="rounded-full px-4 py-1 text-[#99005E] bg-[#99005e1a] text-xs font-normal flex gap-2 items-center"
                  key={lang.id}
                >
                  <MdOutlineTranslate />
                  {lang.name}
                </div>
              ))}
            </div>
            <div className="flex gap-1 items-center whitespace-nowrap">
              <IoIosStar className="text-[#FFD738]" />
              <p className="text-[#00000066] text-xs md:text-base">
                ({courseDetails.average_rating} Reviews)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[13px]">
            <CalenderIcon />
            <div className="text-[#00000099]">
              {courseDetails.start_date} to {courseDetails.end_date}
            </div>
          </div>
          <Swiper
            ref={swiperRef}
            modules={[FreeMode, Mousewheel]}
            freeMode={true}
            mousewheel={{ forceToAxis: true, sensitivity: 1 }}
            slidesPerView="auto"
            spaceBetween={10}
            className="w-full"
          >
            {tags.map((tag, index) => (
              <SwiperSlide key={index} style={{ width: "auto", height: "0px" }}>
                <div
                  className={`${
                    index === active
                      ? "bg-primary text-white"
                      : "bg-[#EFEFF2] text-black"
                  } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                  onClick={() => setActive(index)}
                  aria-label={`Switch to ${tag} tab`}
                >
                  {tag}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {active === 0 && (
            <TestSeriesCourseDetailOverView
              about={courseDetails.about}
              instructions={courseDetails.exam_series_what_you_will_get}
            />
          )}
          {active === 1 && (
            <TestSeriesCourseDetailReview
              testSeriesSlug={testSeriesSlug || ""}
              purchased={courseDetails?.purchased}
              examseries_slug={courseDetails?.slug || ""}
              review={courseDetails?.review}
            />
          )}
          {active === 2 && (
            <TestSeriesDetailExams exams={courseDetails.exam_series_exams} />
          )}
          {active === 3 && (
            <TestSeriesCourseDetailFaq faqs={courseDetails.exam_series_faqs} />
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div
            className="rounded-3xl bg-white p-6 shadow-lg"
            style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
          >
            {/* <div
              className="my-6 px-4 rounded-xl bg-white p-4"
              style={{
                boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
              }}
            >
              <p className="text-primary text-base mb-2">Course Price:</p>
              <div className="flex gap-4 items-center">
                <p className="text-primary text-2xl font-bold">
                  ₹{courseDetails.sale_price}
                </p>
                <p className="line-through text-xl text-[#00000066]">
                  ₹{courseDetails.mrp}
                </p>
              </div>
            </div> */}

            <div className="space-y-4 ">
              {/* <div className="border-b-[1px] w-full border-[#EFEFF2] my-4" /> */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ExamIcon />
                  <p className="text-[#000000B2] font-medium">Exams</p>
                </div>
                <p className="text-[#00000080]">{courseDetails.exam_count}</p>
              </div>
              <div className="border-b-[1px] w-full border-[#EFEFF2] my-4" />
            </div>
            <div className="mt-8">
              <p className="text-base font-semibold mb-3">Share this course:</p>
              <div className="flex gap-3 justify-start">
                {/* Social Share Buttons */}
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() =>
                    window.open(
                      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        shareData.url
                      )}`,
                      "_blank"
                    )
                  }
                  aria-label="Share on Facebook"
                >
                  <FaFacebookF className="text-[#6D6C80]" />
                </button>
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() =>
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(
                        `${shareData.text} - ${shareData.url}`
                      )}`,
                      "_blank"
                    )
                  }
                  aria-label="Share on WhatsApp"
                >
                  <IoLogoWhatsapp className="text-[#6D6C80]" />
                </button>
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() =>
                    window.open(
                      `https://www.instagram.com/create/story?url=${encodeURIComponent(
                        shareData.url
                      )}`,
                      "_blank"
                    )
                  }
                  aria-label="Share on Instagram"
                >
                  <RiInstagramFill className="text-[#6D6C80] text-lg" />
                </button>
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() =>
                    window.open(
                      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        `${shareData.text} - ${shareData.url}`
                      )}`,
                      "_blank"
                    )
                  }
                  aria-label="Share on Twitter"
                >
                  <FaXTwitter className="text-[#6D6C80]" />
                </button>
                <RWebShare data={shareData}>
                  <button
                    className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                    aria-label="Share via native share"
                  >
                    <span className="text-[#6D6C80] text-sm">
                      <FaLink />
                    </span>
                  </button>
                </RWebShare>
              </div>
            </div>
          </div>
          <div className="mt-6">
            {!courseDetails?.free_exam_series && (
              <>
                <p className="text-base font-semibold mb-4">PRICE DETAILS</p>
                <div className="border-b-[1px]"></div>
                <div className="space-y-2 text-gray-700 ">
                  <div className="my-8 space-y-2">
                    <div className="flex justify-between text-base">
                      <span>Price</span>
                      <span> ₹{courseDetails.sale_price}</span>
                    </div>

                    <div className="flex justify-between text-base">
                      <span>Discount</span>
                      <span className="text-green-500">-₹{discountAmount}</span>
                    </div>
                  </div>
                  <hr />
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total Amount</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>
              </>
            )}

            <p className="text-[0.780rem] text-gray-500 mt-4 leading-5">
              Your info will be saved to a Shop account. By continuing, you
              agree to Shops{" "}
              <span className="underline">Terms of Service </span> and
              acknowledge the <span className="underline">Privacy Policy.</span>
            </p>
            <div className="mt-4">
              {courseDetails.purchased ? (
                <button
                  onClick={() => {
                    router.push(
                      `/purchased-test-series?razorpay_orderId=${courseDetails?.purchase_id}&orderId=${courseDetails?.order_id}`
                    );
                  }}
                  className="bg-primary text-white w-full text-center py-3 px-4 rounded-xl text-sm font-semibold mb-6 cursor-pointer"
                >
                  Access
                </button>
              ) : (
                <button
                  onClick={handleProceedToBuy}
                  disabled={isPending}
                  className="bg-primary text-white w-full text-center py-3 px-4 rounded-xl text-sm font-semibold mb-6 cursor-pointer"
                >
                  {isPending
                    ? "Processing..."
                    : courseDetails?.free_exam_series
                    ? "Free"
                    : "Proceed To Buy"}
                </button>
              )}
            </div>
          </div>
          <TestSeriesCoupon
            couponList={examCoupons}
            onCouponApplied={setAppliedCoupon}
            appliedCoupon={appliedCoupon}
          />
        </div>
      </div>
    </div>
  );
}
