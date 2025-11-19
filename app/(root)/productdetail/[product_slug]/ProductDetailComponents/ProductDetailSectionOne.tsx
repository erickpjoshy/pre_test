import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { MdOutlineTranslate } from "react-icons/md";
import StarRating from "@/components/shared/StarRating";
import { HiOutlineBellAlert } from "react-icons/hi2";
import { GoHeart, GoHeartFill } from "react-icons/go";
import { FiPlus } from "react-icons/fi";
import { FiMinus } from "react-icons/fi";
import {
  useCartAddWithCount,
  useDirectBuyProduct,
  useNotifyAdd,
  useWishListAddRemove,
} from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { useRouter } from "next/navigation";

interface product {
  id: number;
  slug: string;
  stock: number;
  name: string;
  main_category_name: string;
  average_rating: number;
  mrp: number;
  sale_price: number;
  in_wishlist: boolean;
  language_name: string;
  description: string;
  product_images: string[];
  cart_quantity: number;
  review_count: number;
  offer_percentage: number;
}

interface ProductDetailSectionOneInterFace {
  prdDetailData: product;
}
export default function ProductDetailSectionOne({
  prdDetailData,
}: ProductDetailSectionOneInterFace) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();
  const [productCount, setProductCount] = useState(1);
  const { mutate: addRemoveWishlist } = useWishListAddRemove(prdDetailData?.id);
  const { mutate: addDirectBuy } = useDirectBuyProduct(prdDetailData?.slug);
  const { mutate: addCartWithCount } = useCartAddWithCount(
    prdDetailData?.slug,
    productCount
  );
  const { mutate: addNotify } = useNotifyAdd(prdDetailData?.id);
  const [naturalAspect, setNaturalAspect] = useState(1); // Default 1:1

  // useEffect(() => {
  //   setProductCount(prdDetailData?.cart_quantity || 1);
  // }, [prdDetailData]);
  const queryClient = useQueryClient();

  const handleWishlistClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (isAuthenticated()) {
      addRemoveWishlist(undefined, {
        onSuccess: () => {
          // Refetch the book list data after the wishlist operation
          queryClient.invalidateQueries({ queryKey: ["productDetail"] });
        },
        onError: (error) => {
          console.error("Error adding/removing from wishlist:", error);
        },
      });
    } else {
      toggleLoginModal();
    }
  };

  const [activeImage, setActiveImage] = useState<string | undefined>();
  useEffect(() => {
    if (
      prdDetailData?.product_images &&
      prdDetailData.product_images.length > 0
    ) {
      setActiveImage(prdDetailData.product_images[0]);
    }
  }, [prdDetailData]);
  // Zoom functionality'

  const handleZoomImage = (e: React.MouseEvent<HTMLImageElement>) => {
    const zoomContainer =
      e.currentTarget.parentElement?.querySelector<HTMLDivElement>(
        ".zoom-container"
      );

    if (!zoomContainer || !naturalAspect) return;

    const img = e.currentTarget;
    const { left, top, width, height } = img.getBoundingClientRect();

    // Get mouse position relative to image
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;

    // Zoom parameters
    const zoomLevel = 3;
    const zoomWidth = 600; // Your container width
    const zoomHeight = 400; // Your container height

    // Calculate background dimensions
    const bgWidth = zoomWidth * zoomLevel;
    const bgHeight = (zoomWidth / naturalAspect) * zoomLevel; // Maintain aspect ratio

    // Position calculation with edge clamping
    const posX = Math.max(
      0,
      Math.min(
        x * bgWidth - zoomWidth / 2, // Center horizontally
        bgWidth - zoomWidth
      )
    );

    const posY = Math.max(
      0,
      Math.min(
        y * bgHeight - zoomHeight / 2, // Center vertically
        bgHeight - zoomHeight
      )
    );

    zoomContainer.style.backgroundPosition = `-${posX}px -${posY}px`;
    zoomContainer.style.display = "block";
  };

  const handleLeaveImageZoom = (e: any) => {
    const zoomContainer =
      e.currentTarget.parentElement.querySelector(".zoom-container");
    zoomContainer.style.display = "none";
  };

  const handleCartClick = () => {
    if (isAuthenticated()) {
      addCartWithCount(undefined, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["cartCount"] });
          setProductCount(1);
          toast.success("Product added to cart successfully");
          router.push("/cart");
        },
        onError: (error: any) => {
          if (
            error.response &&
            error.response.data &&
            error.response.data.error
          ) {
            toast.error(error.response.data.error); // Display the error message from the response
          } else {
            toast.error("Error adding product to cart"); // Fallback error message
          }
        },
      });
    } else {
      toggleLoginModal();
    }
  };

  const handleNotifyClick = () => {
    if (isAuthenticated()) {
      addNotify(undefined, {
        onSuccess: () => {
          toast.success("Product added to notify successfully");
        },
        onError: (error: any) => {
          if (
            error.response &&
            error.response.data &&
            error.response.data.error
          ) {
            toast.error(error.response.data.error); // Display the error message from the response
          } else {
            toast.error("Error adding product to notify"); // Fallback error message
          }
        },
      });
    } else {
      toggleLoginModal();
    }
  };

  const handleDirectBuyClick = () => {
    if (isAuthenticated()) {
      addDirectBuy(productCount, {
        // Pass the productCount as the quantity
        onSuccess: (data) => {
          // Assuming the response data contains a checkoutId
          const checkoutId = data.order.id;
          if (checkoutId) {
            router.push(`/checkout/${checkoutId}`); // Navigate to the checkout page
          } else {
            toast.error("Checkout ID not found in response");
          }
        },
        onError: (error: any) => {
          if (
            error.response &&
            error.response.data &&
            error.response.data.error
          ) {
            toast.error(error.response.data.error); // Display the error message from the response
          } else {
            toast.error("Error adding product to notify"); // Fallback error message
          }
        },
      });
    } else {
      toggleLoginModal();
    }
  };

  useEffect(() => {
    if (activeImage) {
      const img = new Image();
      img.src = activeImage;
      img.onload = () => {
        setNaturalAspect(img.width / img.height);
      };
    }
  }, [activeImage]);

  return (
    <div className="grid grid-cols-3 mt-10 gap-4">
      {/* ------------product main image-------------- */}
      <div className="d-flex flex-column col-span-3 md:col-span-1">
        <div className="rounded-lg p-1 relative h-[24rem]  bg-[#F5F5F5] flex justify-center items-center w-full">
          <img
            src={activeImage}
            className="h-full w-full object-contain"
            onMouseMove={handleZoomImage}
            onMouseLeave={handleLeaveImageZoom}
          />
          {/* Zoom container */}
          <div
            className="zoom-container absolute bg-white p-1 top-0 overflow-hidden rounded-lg "
            style={{
              backgroundImage: `url(${activeImage})`,
              backgroundRepeat: "no-repeat",
              width: "600px",
              height: "400px", // Your desired height
              backgroundSize: `${600 * 3}px auto`, // 3x zoom
              backgroundPosition: "0% 0%",
              position: "absolute",
              right: "-610px",
              top: "0",
              zIndex: 10,
              display: "none",
              overflow: "hidden",
              border: "1px solid #eee",
              borderRadius: "8px",
            }}
          ></div>
        </div>
        {/* ------------additional images swiper-------------- */}

        <div className="mt-3 relative">
          <button className="prd-button-prev text-white flex items-center justify-center">
            <IoIosArrowBack />
          </button>
          <Swiper
            spaceBetween={10}
            slidesPerView={4}
            navigation={{
              nextEl: ".prd-button-next",
              prevEl: ".prd-button-prev",
            }}
            className="position-relative"
            modules={[Navigation]}
            // onSlideChange={() => console.log('slide change')}
            // onSwiper={swiper => console.log(swiper)}
          >
            {prdDetailData?.product_images?.map((img_url, i) => (
              <SwiperSlide key={i}>
                <div
                  className={`w-full bg-[#F5F5F5] rounded-lg p-3 h-20 ${
                    activeImage === img_url
                      ? " border-primary border-[1px]"
                      : ""
                  }`}
                  onClick={() => setActiveImage(img_url)}
                >
                  <img
                    src={img_url}
                    className="h-full w-full object-contain  cursor-pointer"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Custom Navigation Buttons */}
          {/* <div className="swiper-nav-btns"> */}
          <button className="prd-button-next flex items-center justify-center">
            <IoIosArrowForward />
          </button>
          {/* </div> */}
        </div>
      </div>
      {/* ------------product main image-------------- */}
      {/* ------------product details-------------- */}
      <div className="col-span-3  md:col-span-2 flex flex-col gap-2 sm:gap-3 px-3">
        {prdDetailData?.stock <= 0 && (
          <p className="text-[#F00] text-lg sm:text-xl">Out of Stock</p>
        )}

        {prdDetailData?.stock > 0 && prdDetailData?.stock <= 10 && (
          <p className="text-[#fe9000] text-lg sm:text-xl">
            Only {prdDetailData?.stock} left
          </p>
        )}
        <p className="text-2xl sm:text-3xl font-semibold ">
          {prdDetailData?.name}
        </p>
        <div className="flex  gap-4 flex-wrap">
          <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal">
            {prdDetailData?.main_category_name}
          </div>
          <div className="rounded-full px-4 py-1 text-[#99005E] bg-[#99005e1a] text-xs font-normal flex gap-2 items-center">
            <MdOutlineTranslate />
            {prdDetailData?.language_name}
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <StarRating value={prdDetailData?.average_rating} />{" "}
          <div className="text-sm font-normal text-[#00000080]">
            ({prdDetailData?.review_count} Reviews)
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <div className="text-xl text-primary font-semibold">
            ₹{prdDetailData?.sale_price}
          </div>
          {prdDetailData?.mrp !== prdDetailData?.sale_price && (
            <>
              <div className="text-base font-normal text-[#00000080] line-through">
                ₹{prdDetailData?.mrp}
              </div>
              {prdDetailData?.offer_percentage > 0 && (
                <div className="text-base font-normal text-[#008217]">
                  {prdDetailData?.offer_percentage}% off
                </div>
              )}
            </>
          )}
        </div>
        {prdDetailData?.stock > 0 && (
          <div className="border-[1px] border-[#D9D9D9] rounded-full p-1 w-fit flex gap-1  select-none my-2">
            <div
              className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-full cursor-pointer"
              onClick={() => {
                if (productCount > 0) {
                  setProductCount(productCount - 1);
                }
              }}
            >
              <FiMinus />
            </div>
            <div className="w-8 border-none flex justify-center items-center tex-base ">
              {productCount}
            </div>
            <div
              className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-full cursor-pointer"
              onClick={() => {
                setProductCount(productCount + 1);
              }}
            >
              <FiPlus />
            </div>
          </div>
        )}

        <div>
          <div className="flex gap-4 items-center">
            {prdDetailData?.stock <= 0 ? (
              <button
                className=" bg-primary flex items-center gap-1 text-white font-semibold px-6 py-2 rounded-xl"
                onClick={handleNotifyClick}
              >
                Notify Me <HiOutlineBellAlert size={18} />
              </button>
            ) : (
              <button
                className=" bg-primary flex items-center gap-1 text-white font-semibold px-8 py-2 rounded-xl"
                onClick={handleDirectBuyClick}
              >
                Buy Now
              </button>
            )}
            <div
              className="rounded-full p-2 border-[1px] justify-center items-center flex cursor-pointer"
              onClick={handleCartClick}
            >
              <IoCartOutline className="text-xl text-primary" />
            </div>
            <div
              className="rounded-full p-2 border-[1px] justify-center items-center flex"
              onClick={handleWishlistClick}
            >
              {prdDetailData?.in_wishlist ? (
                <GoHeartFill className="text-xl text-ruby" />
              ) : (
                <GoHeart className="text-xl text-primary" />
              )}
            </div>
          </div>
          {prdDetailData?.stock <= 0 && (
            <p className="italic text-xs sm:text-sm font-normal text-primary mt-3">
              Get notified when this item comes back in stock
            </p>
          )}
        </div>
        <p className="text-base font-medium">Description</p>

        <div
          className="text-sm font-normal text-[#595959] text-editor"
          dangerouslySetInnerHTML={{ __html: prdDetailData?.description }}
        />
      </div>
    </div>
  );
}
