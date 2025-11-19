import { useLocation, useNavigate } from "react-router-dom";
import { GoHome } from "react-icons/go";
import { GoHeart } from "react-icons/go";
import { LiaShoppingBasketSolid } from "react-icons/lia";
import { BsCart3 } from "react-icons/bs";
import { IoBookOutline } from "react-icons/io5";
import { useAuthStore } from "@/stores/authStore";
import { useCartCount } from "@/services/api";
import { useStateStore } from "@/stores/stateStore";

export default function MobileFooter() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toggleLoginModal } = useStateStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { data: cartCount = 0 } = useCartCount();
  // Define the paths for each link
  const paths = {
    home: "/",
    wishlist: "/wishlist",
    cart: "/cart",
    buy: "/product-shop",
    courses: "/all-courses",
  };

  // Function to determine if a link is active
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="bg-white fixed md:hidden w-full z-20 bottom-0 start-0 py-4 sm:py-6 pt-2 pb-4 px-8">
      <div className="flex justify-between">
        <div
          className={`flex flex-col justify-center items-center gap-1 w-12 ${
            isActive(paths.home) ? "text-primary" : "text-[#8C8C8C]"
          }`}
          onClick={() => {
            navigate("/");
          }}
        >
          <GoHome size={22} />
          <p className="text-xs">Home</p>
        </div>
        <div
          className={`flex flex-col justify-center items-center gap-1 w-12 ${
            isActive(paths.wishlist) ? "text-primary" : "text-[#8C8C8C]"
          }`}
          onClick={() => {
            isAuthenticated() ? navigate("/wishlist") : toggleLoginModal();
          }}
        >
          <GoHeart size={22} />
          <p className="text-xs">WishList</p>
        </div>
        <div
          className={`flex flex-col justify-center items-center gap-1 w-12 ${
            isActive(paths.cart) ? "text-primary" : "text-[#8C8C8C]"
          }`}
          onClick={() => {
            isAuthenticated() ? navigate("/cart") : toggleLoginModal();
          }}
        >
          <div className="relative">
            <LiaShoppingBasketSolid size={24} />
            {isAuthenticated() && cartCount > 0 && (
              <div className="absolute top-1 -right-1">
                <div className="bg-ruby rounded-full w-3 h-3 text-[6px] flex items-center justify-center text-white">
                  {cartCount}
                </div>
              </div>
            )}
          </div>
          <p className="text-xs">Cart</p>
        </div>
        <div
          className={`flex flex-col justify-center items-center gap-1 w-12 ${
            isActive(paths.buy) ? "text-primary" : "text-[#8C8C8C]"
          }`}
          onClick={() => {
            navigate("/product-shop");
          }}
        >
          <BsCart3 size={22} />
          <p className="text-xs">Buy</p>
        </div>
        <div
          className={`flex flex-col justify-center items-center gap-1 w-12 ${
            isActive(paths.courses) ? "text-primary" : "text-[#8C8C8C]"
          }`}
          onClick={() => {
            navigate("/all-courses");
          }}
        >
          <IoBookOutline size={22} />
          <p className="text-xs">Courses</p>
        </div>
      </div>
    </div>
  );
}
