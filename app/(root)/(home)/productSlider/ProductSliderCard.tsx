import { IoIosStar } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { GoHeart, GoHeartFill } from "react-icons/go";
import {
  useCartAdd,
  useDirectBuyProduct,
  useNotifyAdd,
  useWishListAddRemove,
} from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { HiOutlineBellAlert } from "react-icons/hi2";
import { useAuthStore } from "@/stores/authStore";
import { useStateStore } from "@/stores/stateStore";
import { useRouter } from "next/navigation";
import { Product } from "@/types/interfaces";

// Define the props for the CourseSliderCard component
interface ProductSliderCardProps {
  item: Product;
}

const ProductSliderCard: React.FC<ProductSliderCardProps> = ({ item }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: addRemoveWishlist } = useWishListAddRemove(item.id);
  const { mutate: addCart } = useCartAdd(item?.slug);
  const { mutate: addNotify } = useNotifyAdd(item?.id);
  const { mutate: addDirectBuy } = useDirectBuyProduct(item?.slug);

  const { isAuthenticated } = useAuthStore();
  const { toggleLoginModal } = useStateStore();
  const handleWishlistClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (isAuthenticated()) {
      addRemoveWishlist(undefined, {
        onSuccess: () => {
          // Refetch the book list data after the wishlist operation
          queryClient.invalidateQueries({ queryKey: ["books"] });
          if (window.location.pathname.startsWith("/productdetail/")) {
            queryClient.invalidateQueries({ queryKey: ["productDetail"] });
          }
        },
        onError: (error) => {
          console.error("Error adding/removing from wishlist:", error);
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
            router.push(`/checkout/${checkoutId}`); // router.push to the checkout page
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
    <div className="relative flex flex-col product-card overflow-hidden bg-white rounded-2xl my-5 md:my-10  p-4 shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)]  hover:shadow-[0px_0px_22px_3px_rgba(0,_0,_0,_0.1)] transition-all duration-300 ease-in-out">
      {item?.stock <= 0 && (
        <div className="absolute top-0 left-0 z-10">
          <p className="text-[#FF0000] bg-[#FFE0E0] px-3 sm:px-4 py-1 text-xs sm:text-sm rounded-br-md">
            Out of stock
          </p>
        </div>
      )}
      {item?.stock > 0 && item?.stock <= 10 && (
        <div className="absolute top-0 left-0 z-10">
          <p className="text-[#0044fe] bg-[#e8f2ff] px-3 sm:px-4 py-1 text-xs sm:text-sm rounded-br-md">
            only {item?.stock} left
          </p>
        </div>
      )}
      <div
        className="relative swiper-img-container overflow-hidden w-full cursor-pointer rounded-2xl h-[8.375rem] md:h-[12.375rem] bg-gray-100"
        onClick={() => {
          router.push(`/productdetail/${item?.slug}`);
        }}
      >
        <img
          src={item?.featured_image}
          alt={item?.name}
          className="overflow-hidden w-full h-full object-contain"
        />
        <div className="absolute top-4 right-4">
          <button
            type="button"
            onClick={handleWishlistClick} // Correctly call the function
            className="border-[#D9D9D9] border-[1px] rounded-full p-2 w-10 h-10 flex items-center justify-center"
          >
            {item?.in_wishlist ? (
              <GoHeartFill className="text-xl text-ruby" />
            ) : (
              <GoHeart className="text-xl text-primary" />
            )}
          </button>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between sm:mb-2">
          <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal">
            {item?.main_category_name}
          </div>
          <div className="flex gap-1 items-center">
            <IoIosStar className="text-[#FFD738]" />
            <p className="text-[#00000066] text-xs md:text-base">
              ({item?.average_rating} Reviews)
            </p>
          </div>
        </div>
        <div className="min-h-12 flex items-center">
          <p
            className="sm:text-base text-sm  font-semibold cursor-pointer  line-clamp-2 text-ellipsis"
            onClick={() => router.push(`/productdetail/${item?.slug}`)}
          >
            {item?.name}
          </p>
        </div>
        <div className="flex gap-1 items-center sm:mt-2">
          <p className="text-primary font-semibold text-base">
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
            className=" border-[#D9D9D9] border-[1px] rounded-full p-2 w-10 h-10 flex items-center justify-center"
          >
            <IoCartOutline className="text-xl text-primary" />
          </button>
          {item?.stock <= 0 ? (
            <button
              className=" bg-primary flex items-center justify-center gap-1 text-white text-sm font-semibold px-4 md:px-8 py-2 rounded-xl w-full"
              onClick={handleNotifyClick}
            >
              Notify Me <HiOutlineBellAlert size={18} />
            </button>
          ) : (
            <button
              className="bg-primary text-white px-4 md:px-8 py-2 text-sm font-semibold  rounded-xl w-full"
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

export default ProductSliderCard;
