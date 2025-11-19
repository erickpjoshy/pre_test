"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { MdOutlineTranslate } from "react-icons/md";
import { IoIosStar } from "react-icons/io";
import {
  BookIcon,
  CalenderIcon,
  ClockIcon,
  ExamIcon,
  CertificateIcon,
} from "@/public/assets/SvgIcons";
import { useRef, useState } from "react";
import { FaLink, FaPlay } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import { FaXTwitter } from "react-icons/fa6";
import CourseDetailOverView from "./CourseDetailOverView";
import CourseDetailInstructors from "./CourseDetailInstructors";
import CourseDetailReview from "./CourseDetailReview";
import CourseDetailSubjects from "./CourseDetailSubjects";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";

import CourseIntroVideoDialog from "@/components/shared/CourseIntroVideoDialog";

import { RWebShare } from "react-web-share";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { handlePay } from "@/components/payment/RazorPay";
import CourseCoupon from "./CourseCoupon";
import { Coupon } from "@/types/interfaces";
import { useRouter } from "next/navigation";
import {
  useaddCheckOutOfCourse,
  useCourseDetails,
  useCourseMaterialsDetails,
  useGetCourseCoupon,
  useGetProfileDetails,
  useUpdateBookingStatusOfCourse,
} from "@/services/api";

export default function CourseDetails({
  course_slug,
}: {
  course_slug: string;
}) {
  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();
  const router = useRouter();
  const tags = ["Overview", "Instructors", "Reviews", "Subjects"];
  const [active, setActive] = useState(0);
  const [modal2OpenState, setModal2Open] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const swiperRef = useRef(null);

  const {
    data: courseDetails,
    isLoading,
    isError,
  } = useCourseDetails(course_slug || "");
  const { data: courseCoupons } = useGetCourseCoupon(course_slug || "");
  const {
    data: courseMaterialDetails,
    isLoading: isCourseMaterialDetailsLoading,
    isError: isCourseMaterialDetailsError,
  } = useCourseMaterialsDetails(course_slug || "");
  const { data: profileData } = useGetProfileDetails();
  const { mutate: addCheckOutOfCourse } = useaddCheckOutOfCourse();
  const { mutate: updateBookingStatusOfCourse } =
    useUpdateBookingStatusOfCourse();

  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePlayClick = (mediaUrl: string) => {
    setCurrentVideoUrl(mediaUrl);
    setIsDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  const CourseDetailSkeleton = () => {
    return (
      <div className="container mx-auto px-4">
        <p className="text-4xl font-medium mb-4">Course Detail</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: `${course_slug}`, path: `/course-details/${course_slug}` },
          ]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 mt-6">
          {/* Main Content - Takes up 2 columns on medium screens and above */}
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

          {/* Sidebar - Takes up 1 column on medium screens and above */}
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

  // Early return for loading or error states
  if (isLoading || isCourseMaterialDetailsLoading) {
    return <CourseDetailSkeleton />;
  }

  if (isError || isCourseMaterialDetailsError) {
    return <div>Error fetching course details</div>;
  }

  if (!courseDetails) {
    return <div>No course details found</div>;
  }

  const {
    name,
    language,
    instructions,
    instructors,
    main_category_name,
    start_date,
    end_date,
    sale_price,
    thumbnail_image,
    intro_video,
    about,
    average_rating,
    course_duration,
    certification,
    chapter_count,
    exam_count,
    purchased,
    razorpay_order_id,
    order_id,
    free_course,
    review,
  } = courseDetails;

  const shareData = {
    title: name,
    text: `Check out this course: ${name}`,
    url: window.location.href,
  };

  const handlePaymentSuccess = (razorpay_order_id: string) => {
    // Call the mutation to update booking status
    updateBookingStatusOfCourse(razorpay_order_id, {
      onSuccess: () => {
        router.push(
          `/course-payment/success?razorpay_order_id=${razorpay_order_id}`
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
      const orderData: any = {
        course_slug: course_slug,
        coupon_id: appliedCoupon?.id || null,
      };
      addCheckOutOfCourse(orderData, {
        onSuccess: (response) => {
          console.log(response, "response");

          const { final_amount } = response;
          const { razorpay_order_id } = response;
          const { order_id } = response;
          const userDetails = {
            name: profileData?.user?.name,
            phone: profileData?.user?.phone_number,
          };
          console.log(free_course, "free_course");

          if (free_course) {
            router.push(`/course-payment/success?order_id=${order_id}`);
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
      });
    } else {
      toggleLoginModal();
    }
  };

  // Calculate prices
  const discountAmount = appliedCoupon?.discount_amount || 0;
  const totalAmount = sale_price - discountAmount;

  console.log(modal2OpenState);

  return (
    <div className="container mx-auto px-4">
      <p className="text-3xl md:text-4xl font-medium mb-4">Course Detail</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: `${course_slug}`, path: `/course-details/${course_slug}` },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 mt-6">
        {/* Main Content - Takes up 2 columns on medium screens and above */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl w-full h-[12rem] md:h-[22rem]">
            <img
              src={thumbnail_image}
              className="w-full h-full object-cover"
              alt={name}
            />
          </div>
          <p className="text-2xl font-semibold">{name}</p>

          <div className="flex flex-wrap gap-2">
            <div className="rounded-full h-fit w-fit px-4 py-1 bg-[#EFEFF2] text-xs font-normal whitespace-nowrap">
              {main_category_name}
            </div>
            <div className="flex gap-2 flex-wrap">
              {language?.map((lang: any) => (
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
                ({average_rating} Reviews)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[13px]">
            <CalenderIcon />
            <div className="text-[#00000099]">
              {start_date} to {end_date}
            </div>
          </div>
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
            {tags?.map((tag, index) => (
              <SwiperSlide key={index} style={{ width: "auto", height: "0px" }}>
                <div
                  className={`${
                    index === active
                      ? "bg-primary text-white"
                      : "bg-[#EFEFF2] text-black"
                  } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                  onClick={() => setActive(index)}
                >
                  {tag}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {active === 0 && (
            <CourseDetailOverView about={about} instructions={instructions} />
          )}
          {active === 1 && (
            <CourseDetailInstructors instructors={instructors} />
          )}
          {active === 2 && (
            <CourseDetailReview
              purchased={purchased}
              averageRating={average_rating}
              course_slug={course_slug ? String(course_slug) : ""}
              order_id={order_id}
              instructors={instructors}
              review={review}
            />
          )}
          {active === 3 && (
            <CourseDetailSubjects
              courseMaterialDetails={courseMaterialDetails}
            />
          )}
        </div>

        {/* Sidebar - Takes up 1 column on medium screens and above */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div
            className="rounded-3xl bg-white p-6 shadow-lg"
            style={{
              boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
            }}
          >
            <div className="relative rounded-xl overflow-hidden mb-6">
              <img
                src={thumbnail_image}
                className="w-full h-full object-cover"
                alt={name}
              />
              <div className="absolute inset-0 flex justify-center items-center">
                <div
                  className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center cursor-pointer hover:bg-teal-600 transition-colors"
                  role="button"
                  aria-label="Play video"
                  onClick={() => handlePlayClick(intro_video)}
                >
                  <FaPlay className="text-lg text-white pl-1" />
                </div>
              </div>
            </div>
            {/* <div
              className="my-6 p-4 rounded-xl bg-white"
              style={{
                boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
              }}
            >
              <p className="text-primary text-base mb-2">Course Price:</p>
              <div className="flex gap-4 items-center">
                <p className="text-primary text-2xl font-bold">
                  ₹{sale_price}
                </p>
                <p className="line-through text-xl text-[#00000066]">
                  ₹{mrp}
                </p>
              </div>
            </div> */}
            <p className="font-semibold mb-4 text-base pt-2">
              Course Includes:
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <p className="text-[#000000B2] font-medium">Duration</p>
                </div>
                <p className="text-[#00000080]">{course_duration}</p>
              </div>
              <div className="border-b-[1px] w-full border-[#EFEFF2] my-4" />
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <BookIcon />
                  <p className="text-[#000000B2] font-medium">Chapters</p>
                </div>
                <p className="text-[#00000080]">{chapter_count}</p>
              </div>
              <div className="border-b-[1px] w-full border-[#EFEFF2] my-4" />
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ExamIcon />
                  <p className="text-[#000000B2] font-medium">Exams</p>
                </div>
                <p className="text-[#00000080]">{exam_count}</p>
              </div>

              <div className="border-b-[1px] w-full border-[#EFEFF2] my-4" />
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <CertificateIcon />
                  <p className="text-[#000000B2] font-medium">Certifications</p>
                </div>
                <p className="text-[#00000080]">
                  {certification ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div className="mt-8">
              <p className="text-base font-semibold mb-3">Share this course:</p>
              <div className="flex gap-3 justify-start">
                {/* Facebook */}
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() => {
                    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      shareData.url
                    )}`;
                    window.open(facebookUrl, "_blank");
                  }}
                >
                  <FaFacebookF className="text-[#6D6C80]" />
                </button>

                {/* WhatsApp */}
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() => {
                    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
                      `${shareData.text} - ${shareData.url}`
                    )}`;
                    window.open(whatsappUrl, "_blank");
                  }}
                >
                  <IoLogoWhatsapp className="text-[#6D6C80]" />
                </button>

                {/* Instagram */}
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() => {
                    const instagramUrl = `https://www.instagram.com/create/story?url=${encodeURIComponent(
                      shareData.url
                    )}`;
                    window.open(instagramUrl, "_blank");
                  }}
                >
                  <RiInstagramFill className="text-[#6D6C80] text-lg" />
                </button>

                {/* Twitter */}
                <button
                  className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors"
                  onClick={() => {
                    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      `${shareData.text} - ${shareData.url}`
                    )}`;
                    window.open(twitterUrl, "_blank");
                  }}
                >
                  <FaXTwitter className="text-[#6D6C80]" />
                </button>

                {/* Native Share (Web Share API) */}
                <RWebShare
                  data={shareData}
                  onClick={() => console.log("Sharing is awesome!")}
                >
                  <button className="rounded-full h-10 w-10 flex items-center justify-center p-2 bg-[#E6E9EF] hover:bg-[#E6E9EF] transition-colors">
                    <span className="text-[#6D6C80] text-sm">
                      <FaLink />
                    </span>
                  </button>
                </RWebShare>
              </div>
            </div>
          </div>
          {!free_course && (
            <div
              className="col-span-12 md:col-span-5 w-full bg-white p-4 rounded-lg h-fit"
              style={{
                boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
              }}
            >
              <p className="text-base font-semibold mb-4">PRICE DETAILS</p>
              <div className="border-b-[1px]"></div>
              <div className="space-y-2 text-gray-700">
                <div className="my-8 space-y-2">
                  <div className="flex justify-between text-base">
                    <span>Price</span>
                    <span> ₹{sale_price}</span>
                  </div>
                  {appliedCoupon && (
                    <>
                      <div className="flex justify-between text-base">
                        <span>Discount</span>
                        <span className="text-green-500">
                          -₹{discountAmount}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <hr />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>
            </div>
          )}

          <p className="text-[0.780rem] text-gray-500 mt-4 leading-5">
            Your info will be saved to a Shop account. By continuing, you agree
            to Shops <span className="underline">Terms of Service </span> and
            acknowledge the <span className="underline">Privacy Policy.</span>
          </p>
          {purchased ? (
            <button
              onClick={() => {
                router.push(
                  `/purchased-courses/${razorpay_order_id}/${order_id}`
                );
              }}
              className="bg-primary text-white w-full text-center py-3 px-4 rounded-xl text-sm font-semibold mb-6 cursor-pointer"
            >
              Access Course
            </button>
          ) : (
            <button
              onClick={handleProceedToBuy}
              className="bg-primary text-white w-full text-center py-3 px-4 rounded-xl text-sm font-semibold mb-6 cursor-pointer"
            >
              {free_course ? "Free" : "Proceed To Buy"}
            </button>
          )}
          <CourseCoupon
            couponList={courseCoupons}
            onCouponApplied={setAppliedCoupon}
            appliedCoupon={appliedCoupon}
          />
        </div>
      </div>
      <CourseIntroVideoDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        videoUrl={currentVideoUrl}
      />
    </div>
  );
}
