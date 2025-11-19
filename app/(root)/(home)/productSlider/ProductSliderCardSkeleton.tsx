const ProductSliderCardSkeleton: React.FC = () => {
  return (
    <div className="relative flex flex-col product-card overflow-hidden bg-white rounded-2xl my-5 md:my-10 p-4 shadow-lg animate-pulse">
      {/* Image Placeholder */}
      <div className="relative swiper-img-container overflow-hidden w-full cursor-pointer rounded-2xl h-[8.375rem] md:h-[12.375rem] bg-gray-200"></div>

      {/* Content Placeholder */}
      <div className="mt-4">
        <div className="flex justify-between mb-4">
          <div className="rounded-full px-4 py-1 bg-gray-200 text-xs font-normal w-20 h-6"></div>
          <div className="flex gap-1 items-center">
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
            <div className="w-16 h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="flex gap-1 items-center mt-2">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
        <div className="flex mt-2 sm:mt-5 gap-2 mb-2 items-center">
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div className="w-full h-10 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSliderCardSkeleton;
