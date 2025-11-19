"use client";
import { useWishListGet } from "@/services/api";
import ProductFilterCard from "../product-shop/ProductFilterCard";
import NoDataPage from "@/components/shared/NoDataPage";

export default function WishList() {
  const { data: wishList } = useWishListGet();
  return (
    <div className="container mx-auto">
      <p className="text-2xl sm:text-4xl font-medium sm:mb-4 sm:mt-4">
        Wishlist
      </p>
      <div className="border-b-[1px] py-2"></div>
      {wishList?.length === 0 ? (
        <NoDataPage title="No Products" desc="Try searching other products." />
      ) : (
        <div className="w-full relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6 mt-10 mb-10">
          {wishList?.map((item: any) => (
            <ProductFilterCard item={item} key={item?.id} />
          ))}
        </div>
      )}
    </div>
  );
}
