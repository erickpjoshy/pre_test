import { Skeleton } from "@/components/ui/skeleton";
import { PiClockClockwise } from "react-icons/pi";

export default function ExamDetailsBanner({ cmsDetails, isLoading }: { cmsDetails: any, isLoading?: boolean }) {  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-10 pb-20">
      <div className="md:col-span-2 flex flex-col items-start gap-2">
        <div className="w-24 h-24 rounded-2xl overflow-hidden">
          {isLoading ? (
            <Skeleton className="w-full h-full" />
          ) : (
            <img
              src={cmsDetails?.subcategory_image}
              alt={cmsDetails?.subcategory_name}
              className="w-full h-full object-contain"
            />
          )}
        </div>
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-64 mt-4" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-20 w-full mt-1" />
          </>
        ) : (
          <>
            <p className="text-2xl md:text-4xl font-semibold mt-4">{cmsDetails?.subcategory_name}</p>
            <div className="flex items-center gap-2 text-gray-400">
              <PiClockClockwise />
              <p className="text-sm">{cmsDetails?.created}</p>
            </div>
            <p className="text-sm text-gray-500 mt-1 max-w-4xl leading-6 line-clamp-6">
              {cmsDetails?.description}
            </p>
          </>
        )}
      </div>
      <div className="md:col-span-1 flex justify-center md:justify-end">
        <div className="w-72 h-72 rounded-2xl overflow-hidden">
          {isLoading ? (
            <Skeleton className="w-full h-full" />
          ) : (
            <img
              src={cmsDetails?.subcategory_image_two}
              alt={cmsDetails?.subcategory_name}
              className="w-full h-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}