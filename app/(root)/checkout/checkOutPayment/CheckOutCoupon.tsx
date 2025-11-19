import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { Modal } from "antd";
import { useApplyCoupon, useRemoveCoupon } from "@/services/api";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface Coupon {
  id: number;
  code: string;
  applied: boolean;
  discount_amount: number;
  sub_description: string;
  coupon_info: string;
  discount_off: string;
  is_valid: boolean;
}

interface CheckOutCouponProps {
  couponList: Coupon[];
  checkoutId: string;
}

export default function CheckOutCoupon({
  couponList,
  checkoutId,
}: CheckOutCouponProps) {
  const queryClient = useQueryClient();
  const [isCouponInfoModalVisible, setIsCouponInfoModalVisible] =
    useState(false);
  const [selectedCouponInfo, setSelectedCouponInfo] = useState<string>("");
  const [couponCode, setCouponCode] = useState("");
  const { mutate: applyCoupon } = useApplyCoupon(couponCode, checkoutId);
  const { mutate: removecoupon } = useRemoveCoupon(couponCode, checkoutId);

  // Find the applied coupon
  const appliedCoupon = couponList?.find((coupon) => coupon.applied);

  const showModal = (couponInfo: string) => {
    setSelectedCouponInfo(couponInfo);
    setIsCouponInfoModalVisible(true);
  };

  const handleOk = () => {
    setIsCouponInfoModalVisible(false);
  };

  const handleCancel = () => {
    setIsCouponInfoModalVisible(false);
  };

  const handleApplyCouponFn = (code: string) => {
    setCouponCode(code);
    applyCoupon(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["checkoutDetail"] });
        toast.success("Coupon Applied SuccessFully");
      },
      onError: (error: any) => {
        const errorMessage =
          error.response?.data?.error || "Failed to apply coupon";
        toast.error(errorMessage);
      },
    });
  };

  const handleRemoveCouponFn = (code: string) => {
    setCouponCode(code);
    removecoupon(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["checkoutDetail"] });
        setCouponCode("");
        toast.success("Coupon Removed SuccessFully");
      },
    });
  };

  const inputHandleApplyCouponFn = () => {
    applyCoupon(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["checkoutDetail"] });
        toast.success("Coupon Applied SuccessFully");
      },
      onError: (error: any) => {
        const errorMessage =
          error.response?.data?.error || "Failed to apply coupon";
        toast.error(errorMessage);
      },
    });
  };

  // Function to render a single coupon
  const renderCoupon = (item: Coupon) => {
    return (
      <div
        className="rounded-xl border relative overflow-hidden"
        key={item?.id}
      >
        <div
          className={`absolute ${
            item?.is_valid ? "bg-primary" : "bg-gray-200"
          }   h-full w-10 flex items-center justify-center top-0 left-0`}
        >
          <div className="-rotate-90 text-white font-semibold whitespace-nowrap">
            {item?.discount_off}
          </div>
        </div>
        <div
          className={`p-3 ml-10 bg-white ${
            item?.is_valid ? "" : "opacity-20"
          } `}
        >
          <div className="flex items-center justify-between">
            <div className="text-base font-semibold">{item?.code}</div>
            {!item?.applied ? (
              <div
                className={`${
                  item?.is_valid ? "text-primary" : "text-black"
                } text-sm font-semibold cursor-pointer`}
                onClick={() => {
                  handleApplyCouponFn(item.code);
                }}
              >
                APPLY
              </div>
            ) : (
              <div
                className="text-red-600 text-sm font-semibold cursor-pointer"
                onClick={() => {
                  handleRemoveCouponFn(item.code);
                }}
              >
                REMOVE
              </div>
            )}
          </div>
          <p
            className={`${
              item?.is_valid ? "text-primary" : "text-black"
            } mt-2 text-sm`}
          >
            {item?.sub_description}
          </p>
          <div className="border-b-[1px] py-2 border-dashed"></div>
          <div
            className="flex mt-2 items-center gap-1 cursor-pointer"
            onClick={() => showModal(item?.coupon_info)}
          >
            <IoIosInformationCircleOutline />
            <span className="text-sm text-gray-600">Info</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {couponList?.length > 0 && (
        <>
          <div
            className="mt-6 p-6 rounded-xl"
            style={{
              boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
            }}
          >
            <p className="text-lg font-bold">APPLY COUPON</p>
            <div className="border-b-[1px] py-2"></div>
            <div className="flex flex-col gap-4 mt-4">
              <input
                type="text"
                placeholder="Enter coupon code"
                onChange={(e) => {
                  setCouponCode(e.target.value);
                }}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              />
              <button
                className="text-primary border-[1px] border-primary px-4 py-2 rounded-xl hover:text-primary/90 hover:border-primary/90"
                onClick={inputHandleApplyCouponFn}
              >
                Apply
              </button>
            </div>
          </div>
          <div className="my-8">
            {/* Show only the applied coupon if one exists */}
            {appliedCoupon ? (
              <div className="mt-4">
                {/* <p className="text-lg font-bold mb-4">APPLIED COUPON</p> */}
                {renderCoupon(appliedCoupon)}
                <div className="border-[1px] border-primary px-4 py-1 text-center text-primary mt-4 rounded-lg ">
                  Success! Your coupon has been applied.
                </div>
              </div>
            ) : (
              // Show the slider with all coupons if no coupon is applied
              <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                spaceBetween={10}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                className="w-full"
              >
                {couponList?.map((item) => (
                  <SwiperSlide key={item.id}>{renderCoupon(item)}</SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>

          <Modal
            title={null}
            open={isCouponInfoModalVisible}
            onOk={handleOk}
            centered={true}
            onCancel={handleCancel}
            footer={null}
          >
            <p className="mt-4 mb-4 text-2xl text-center font-semibold">
              Coupon info
            </p>
            <div
              className="text-base text-center text-[#595959] text-editor"
              dangerouslySetInnerHTML={{ __html: selectedCouponInfo }}
            />
          </Modal>
        </>
      )}
    </div>
  );
}
