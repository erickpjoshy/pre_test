"use client";
import { QuotesBigBgIcon, QuotesIcon } from "@/public/assets/SvgIcons";
import BreadCrumb from "@/components/shared/BreadCrumb";
import TestimonialCard from "@/components/shared/TestimonialCard";
import VideoDialog from "@/components/shared/VideoDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useTestimonials } from "@/services/api";
import { useState, useEffect, useRef } from "react";

// Skeleton component for video testimonial cards
const VideoTestimonialSkeleton = () => {
  return (
    <div className="relative w-full h-[16rem] md:h-[25rem] rounded-2xl overflow-hidden">
      <Skeleton className="w-full h-full" />
      <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4">
        <Skeleton className="h-6 w-36 mb-2" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Skeleton className="w-12 h-12 rounded-full" />
      </div>
    </div>
  );
};

// Skeleton component for text testimonials
const WordTestimonialSkeleton = () => {
  return (
    <div className="bg-[#F5F5F5] rounded-lg p-4 relative isolate">
      <div className="relative z-20">
        <Skeleton className="h-6 w-6 mb-2" />
        <Skeleton className="h-24 w-full mt-2" />
        <div className="border-b-[1px] border-b-[#0000001a] mt-6"></div>
        <div className="flex mt-4 gap-4 items-center">
          <Skeleton className="rounded-full w-10 sm:w-14 h-10 sm:h-14" />
          <div>
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function TestimonialPage() {
  const [activeTab, setActiveTab] = useState(1);
  const [contentType, setContentType] = useState<"video" | "words">("video");
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const loaderRef = useRef(null);

  const {
    data: testimonialsData,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useTestimonials(contentType);

  const handlePlayClick = (mediaUrl: string) => {
    setCurrentVideoUrl(mediaUrl);
    setIsDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentLoaderRef = loaderRef.current;
    if (currentLoaderRef) {
      observer.observe(currentLoaderRef);
    }

    return () => {
      if (currentLoaderRef) {
        observer.unobserve(currentLoaderRef);
      }
    };
  }, [loaderRef, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Flatten all pages of results into a single array
  const testimonials =
    testimonialsData?.pages.flatMap((page) => page.results) || [];

  // Function to render skeleton loaders based on content type
  const renderSkeletons = () => {
    if (contentType === "video") {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array(8)
            .fill(0)
            .map((_, index) => (
              <VideoTestimonialSkeleton key={index} />
            ))}
        </div>
      );
    } else {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <WordTestimonialSkeleton key={index} />
            ))}
        </div>
      );
    }
  };

  return (
    <div className="container mx-auto px-4">
      <p className="text-4xl font-medium mb-4">Testimonials</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Testimonials", path: `/testimonials` },
        ]}
      />
      <div className="flex mt-4 gap-4 flex-wrap mb-10">
        <div
          className={`${
            activeTab === 1
              ? "bg-primary text-white"
              : "bg-[#EFEFF2] text-black"
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => {
            setActiveTab(1);
            setContentType("video");
          }}
        >
          Video
        </div>
        <div
          className={`${
            activeTab === 2
              ? "bg-primary text-white"
              : "bg-[#EFEFF2] text-black"
          } rounded-full px-4 py-2 cursor-pointer`}
          onClick={() => {
            setActiveTab(2);
            setContentType("words");
          }}
        >
          Words
        </div>
      </div>

      {/* Show skeleton loaders while loading */}
      {isLoading ? (
        renderSkeletons()
      ) : isError ? (
        <div className="text-center py-10">
          <p className="text-lg text-gray-500">Error fetching testimonials</p>
        </div>
      ) : (
        <>
          {contentType === "video" && (
            <>
              {testimonials?.length <= 0 ? (
                <div className="text-center py-10">
                  <p className="text-lg text-gray-500">No data available</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {testimonials.map((testimonial: any, index: number) => (
                    <TestimonialCard
                      key={`${testimonial.id}-${index}`}
                      name={testimonial.name}
                      title={testimonial.title}
                      mediaImage={testimonial.mediaImage}
                      mediaUrl={testimonial.mediaUrl}
                      mediaType={testimonial.mediaType}
                      onPlayClick={handlePlayClick}
                    />
                  ))}
                </div>
              )}
            </>
          )}
          {contentType === "words" && (
            <>
              {testimonials?.length <= 0 ? (
                <div className="text-center py-10">
                  <p className="text-lg text-gray-500">No data available</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {testimonials.map((testimonial: any, index: number) => (
                    <div
                      key={`${testimonial.id}-${index}`}
                      className="bg-[#F5F5F5] rounded-lg p-4 relative isolate"
                    >
                      {/* Background Quote Icon */}
                      <div className="absolute top-0 right-0 z-10">
                        <div className="text-[#EBF2F2]">
                          <QuotesBigBgIcon />
                        </div>
                      </div>

                      {/* Content on top of the background icon */}
                      <div className="relative z-20">
                        <div className="text-primary">
                          <QuotesIcon />
                        </div>
                        <p className="text-sm sm:text-base font-medium mt-2 min-h-24">
                          {testimonial.words}
                        </p>
                        <div className="border-b-[1px] border-b-[#0000001a] mt-6"></div>
                        <div className="flex mt-4 gap-4 items-center">
                          <div className="rounded-full w-10 sm:w-14 h-10 sm:h-14 overflow-hidden">
                            <img
                              src={testimonial?.mediaImage}
                              className="h-full w-full object-cover"
                              alt={testimonial?.name}
                            />
                          </div>

                          <div>
                            <p className="text-lg font-medium">
                              {testimonial?.name}
                            </p>
                            <p className="text-[#8C8C8C] text-sm">
                              {testimonial.title}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Show skeleton for next page loading */}
      {isFetchingNextPage && (
        <div className="mt-4">
          {contentType === "video" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array(4)
                .fill(0)
                .map((_, index) => (
                  <VideoTestimonialSkeleton key={`next-${index}`} />
                ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array(2)
                .fill(0)
                .map((_, index) => (
                  <WordTestimonialSkeleton key={`next-${index}`} />
                ))}
            </div>
          )}
        </div>
      )}

      {/* Invisible loader element for intersection observer */}
      {hasNextPage && (
        <div ref={loaderRef} className="h-10 mt-4 text-center">
          {/* isFetchingNextPage loading is now handled by skeletons above */}
        </div>
      )}

      <VideoDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        videoUrl={currentVideoUrl}
      />
    </div>
  );
}
