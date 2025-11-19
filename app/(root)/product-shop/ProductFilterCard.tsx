"use client";
import { IoIosStar } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { GoHeart, GoHeartFill } from "react-icons/go";
import { useQueryClient } from "@tanstack/react-query";
import {
  useCartAdd,
  useDirectBuyProduct,
  useNotifyAdd,
  useWishListAddRemove,
} from "@/services/api";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { HiOutlineBellAlert } from "react-icons/hi2";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Define the interface for the item prop
interface Product {
  id: number;
  slug: string;
  featured_image: string;
  name: string;
  mrp: number;
  average_rating: number;
  sale_price: number;
  in_wishlist: boolean;
  main_category_name: string;
  stock: number;
  offer_percentage: number;
}

// Define the props for the CourseSliderCard component
interface ProductFilterCardProps {
  item: Product;
}

const ProductFilterCard: React.FC<ProductFilterCardProps> = ({ item }) => {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();
  const queryClient = useQueryClient();

  // Track wishlist state locally to ensure UI consistency
  const [isInWishlist, setIsInWishlist] = useState(item.in_wishlist);

  // Update local state when props change
  useEffect(() => {
    setIsInWishlist(item.in_wishlist);
  }, [item.in_wishlist]);

  const { mutate: addRemoveWishlist, isPending: isWishlistProcessing } =
    useWishListAddRemove(item.id);
  const { mutate: addCart } = useCartAdd(item?.slug);
  const { mutate: addDirectBuy } = useDirectBuyProduct(item?.slug);
  const { mutate: addNotify } = useNotifyAdd(item?.id);

  const handleWishlistClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (isWishlistProcessing) return; // Prevent multiple rapid clicks

    if (isAuthenticated()) {
      // Optimistic UI update
      setIsInWishlist((prevState) => !prevState);

      addRemoveWishlist(undefined, {
        onSuccess: (data) => {
          // Check if the response indicates the actual new state
          if (data && typeof data.in_wishlist === "boolean") {
            setIsInWishlist(data.in_wishlist);
          }

          // Refetch the queries
          queryClient.invalidateQueries({
            queryKey: ["ecommerceProductFilters"],
          });
          queryClient.invalidateQueries({
            queryKey: ["wishlistlist"],
          });

          toast.success(
            isInWishlist ? "Removed from wishlist" : "Added to wishlist"
          );
        },
        onError: (error) => {
          // Revert optimistic update on error
          setIsInWishlist(item.in_wishlist);
          console.error("Error adding/removing from wishlist:", error);
          toast.error("Failed to update wishlist");
        },
      });
    } else {
      toggleLoginModal();
    }
  };

  const handleCartClick = () => {
    if (isAuthenticated()) {
      addCart(undefined, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["cartCount"] });
          toast.success("Product added to cart successfully");
        },
        onError: (error: any) => {
          if (error.response && error.response.data) {
            toast.error(error.response.data.error); // Display the specific error message
          } else {
            console.error("Error add to cart", error);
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
      addDirectBuy(1, {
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

  return (
    <div className="relative flex flex-col product-card overflow-hidden bg-white rounded-2xl  p-2 sm:p-4 border-[1px] border-[#F0F0F0]">
      {item?.stock <= 0 && (
        <div className="absolute top-0 left-0 z-10">
          <p className="text-[#FF0000] bg-[#FFE0E0] px-3 sm:px-4 py-1 text-[10px] sm:text-sm rounded-br-md">
            Out of stock
          </p>
        </div>
      )}
      {item?.stock > 0 && item?.stock <= 10 && (
        <div className="absolute top-0 left-0 z-10">
          <p className="text-[#0044fe] bg-[#e8f2ff] px-3 sm:px-4 py-1 text-[10px] sm:text-sm rounded-br-md">
            only {item?.stock} left
          </p>
        </div>
      )}
      <div
        className="relative swiper-img-container overflow-hidden w-full cursor-pointer rounded-2xl h-[6.375rem] md:h-[14.375rem] bg-gray-100 "
        onClick={() => {
          router.push(`/productdetail/${item?.slug}`);
        }}
      >
        <img
          src={item?.featured_image}
          alt={item?.name}
          className="overflow-hidden w-full h-full object-contain"
        />
        <div className="absolute top-2 sm:top-4 right-2 sm:right-4">
          <button
            type="button"
            onClick={handleWishlistClick}
            disabled={isWishlistProcessing}
            className={`border-[#D9D9D9] border-[1px] rounded-full p-2 w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center ${
              isWishlistProcessing ? "opacity-50" : ""
            }`}
          >
            {isInWishlist ? (
              <GoHeartFill className="text-xl text-ruby" />
            ) : (
              <GoHeart className="text-xl text-primary" />
            )}
          </button>
        </div>
      </div>
      {/* Rest of the component code remains unchanged */}
      <div className="mt-2 sm:mt-4">
        <div className="flex justify-between mb-2 sm:mb-4 flex-wrap gap-2">
          <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-[10px] sm:text-xs font-normal">
            {item?.main_category_name}
          </div>
          <div className="flex gap-1 items-center">
            <IoIosStar className="text-[#FFD738] text-[10px] sm:text-lg" />
            <p className="text-[#00000066] text-[10px] sm:text-xs md:text-base hidden sm:block">
              ({item?.average_rating} Reviews)
            </p>
            <p className="text-[#00000066] text-[10px] sm:text-xs md:text-base sm:hidden">
              ({item?.average_rating})
            </p>
          </div>
        </div>
        <div
          onClick={() => {
            router.push(`/productdetail/${item?.slug}`);
          }}
          className=" min-h-8 flex items-center cursor-pointer"
        >
          <p className="text-xs sm:text-base  font-semibold line-clamp-2 text-ellipsis">
            {item?.name}
          </p>
        </div>
        <div className="flex gap-1 items-center mt-2 flex-wrap ">
          <p className="text-primary font-semibold text-xs sm:text-base">
            ₹{item?.sale_price}
          </p>
          {item?.mrp !== item?.sale_price && (
            <>
              <p className="text-sm text-[#00000066] line-through">
                ₹{item?.mrp}
              </p>
              {item?.offer_percentage > 0 && (
                <p className="text-[#008217] font-bold text-sm ms-2">
                  {item?.offer_percentage}% off
                </p>
              )}
            </>
          )}
        </div>
        <div className="flex mt-2 sm:mt-5 gap-2 mb-2 items-center">
          <button
            type="button"
            onClick={handleCartClick}
            className=" border-[#D9D9D9] border-[1px] rounded-full p-2 w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center"
          >
            <IoCartOutline className="text-xl text-primary" />
          </button>
          {item?.stock <= 0 ? (
            <button
              className="bg-primary flex items-center justify-center gap-1 text-white px-4 md:px-8 py-2 text-xs sm:text-sm font-semibold  rounded-xl w-full"
              aria-label={`Book ${item?.name}`}
              onClick={handleNotifyClick}
            >
              Notify Me{" "}
              <HiOutlineBellAlert size={18} className="hidden sm:block" />
            </button>
          ) : (
            <button
              className="bg-primary text-white px-4 md:px-8 py-2 text-xs sm:text-sm font-semibold  rounded-xl w-full cursor-pointer"
              aria-label={`Book ${item?.name}`}
              onClick={handleDirectBuyClick}
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductFilterCard;
