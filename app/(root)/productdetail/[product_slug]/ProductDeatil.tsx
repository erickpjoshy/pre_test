"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import "./productdeatil.css";
import ProductDetailSectionOne from "./ProductDetailComponents/ProductDetailSectionOne";
import ProductDetailSectionTwo from "./ProductDetailComponents/ProductDetailSectionTwo";
import ProductDetailSectionThree from "./ProductDetailComponents/ProductDetailSectionThree";
import { useProductDetail, useProductDetailReview } from "@/services/api";
// import 'swiper/css/scrollbar';
export default function ProductDeatil({
  product_slug,
}: {
  product_slug: string;
}) {
  const { data: prdDetailData } = useProductDetail(product_slug as string);
  const { data: reviewData } = useProductDetailReview(product_slug as string);
  console.log(reviewData, "reviewData");
  console.log(prdDetailData, "prdDetailDataa");

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Buy Online</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Buy Online", path: `/product-shop/` },
          { name: "Product Details", path: `/product-details` },
        ]}
      />
      <ProductDetailSectionOne prdDetailData={prdDetailData} />
      {/* {reviewData?.results?.length > 0 && ( */}
      <ProductDetailSectionTwo
        reviewData={reviewData}
        prdDetailData={prdDetailData}
      />
      {/* )} */}

      <div className="border-b-[1px] border-[#0000001a] py-6"></div>
      <ProductDetailSectionThree prdDetailData={prdDetailData} />
      <div className="border-b-[1px] border-[#0000001a] py-2"></div>
    </div>
  );
}
