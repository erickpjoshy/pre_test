import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { Modal } from "antd";
import { toast } from "sonner";
import { Coupon } from "@/types/interfaces";

interface CourseCouponProps {
  couponList: Coupon[];
  onCouponApplied: (coupon: Coupon | null) => void;
  appliedCoupon: Coupon | null;
}

export default function TestSeriesCoupon({
  couponList,
  onCouponApplied,
  appliedCoupon,
}: CourseCouponProps) {
  const [isCouponInfoModalVisible, setIsCouponInfoModalVisible] =
    useState(false);
  const [selectedCouponInfo, setSelectedCouponInfo] = useState("");

  const showModal = (couponInfo: string) => {
    setSelectedCouponInfo(couponInfo);
    setIsCouponInfoModalVisible(true);
  };

  const handleApplyCoupon = (coupon: Coupon) => {
    onCouponApplied(coupon);
    toast.success("Coupon applied successfully");
  };

  const handleRemoveCoupon = () => {
    onCouponApplied(null);
    toast.success("Coupon removed successfully");
  };

  const renderCoupon = (item: Coupon) => {
    const isApplied = appliedCoupon?.code === item.code;

    return (
      <div
        className={`rounded-xl border relative overflow-hidden ${
          !item.is_valid ? "opacity-60" : ""
        }`}
        key={item.id}
      >
        <div
          className={`absolute ${
            item.is_valid ? "bg-primary" : "bg-gray-200"
          } h-full w-10 flex items-center justify-center top-0 left-0`}
        >
          <div className="-rotate-90 text-white font-semibold whitespace-nowrap">
            {item.discount_off}
          </div>
        </div>
        <div className="p-3 ml-10 bg-white">
          <div className="flex items-center justify-between">
            <div className="text-base font-semibold text-ellipsis line-clamp-1">
              {item.code}
            </div>

            {!isApplied ? (
              <button
                className="text-primary text-sm font-semibold cursor-pointer hover:underline"
                onClick={() => handleApplyCoupon(item)}
                disabled={!item.is_valid}
              >
                APPLY
              </button>
            ) : (
              <button
                className="text-red-600 text-sm font-semibold cursor-pointer hover:underline"
                onClick={handleRemoveCoupon}
              >
                REMOVE
              </button>
            )}
          </div>
          <p
            className={`${
              item.is_valid ? "text-primary" : "text-gray-500"
            } mt-2 text-sm`}
          >
            {item.sub_description}
          </p>
          <div className="border-b-[1px] py-2 border-dashed"></div>
          <div
            className="flex mt-2 items-center gap-1 cursor-pointer hover:text-gray-800"
            onClick={() => showModal(item.coupon_info)}
          >
            <IoIosInformationCircleOutline />
            <span className="text-sm text-gray-600">Info</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mt-6">
      {appliedCoupon && (
        <>
          <p className="text-lg font-bold">APPLY COUPON</p>
          <div className="border-b-[1px] py-2"></div>
          <div className="my-4">
            {appliedCoupon ? (
              <div className="space-y-4">
                {renderCoupon(appliedCoupon)}
                <div className="border-[1px] border-green-500 px-4 py-2 text-center text-green-500 rounded-lg">
                  Success! Your coupon has been applied.
                </div>
              </div>
            ) : (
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
            title="Coupon Details"
            open={isCouponInfoModalVisible}
            onCancel={() => setIsCouponInfoModalVisible(false)}
            footer={null}
            centered
          >
            <div
              className="text-base text-gray-700 mt-4 text-editor"
              dangerouslySetInnerHTML={{ __html: selectedCouponInfo }}
            />
          </Modal>
        </>
      )}
    </div>
  );
}
