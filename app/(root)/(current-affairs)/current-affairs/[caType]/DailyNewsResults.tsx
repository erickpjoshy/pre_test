import { useEffect, useState, useRef } from "react";
import MediaCard from "@/components/shared/MediaCard";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

interface NewsItem {
  type: string;
  news: {
    id: number;
    language_type: string;
    news_type: "video" | "audio" | "pdf";
    file: string | null;
    video_url: string | null;
    image: string | null;
    date: string;
    time: string;
    read_field: string;
    title: string;
    description: string;
    created: string;
    slug: string;
    main_category: number;
  };
}

interface NewsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NewsItem[];
}

interface DailyNewsResultsProps {
  newsData?: NewsResponse;
  isLoading: boolean;
  onPageChange: (page: number) => void;
  currentPage: number;
  pageSize?: number;
}

const NewsCardSkeleton = () => (
  <div className="space-y-3">
    <Skeleton className="h-48 w-full rounded-lg" />
    <Skeleton className="h-4 w-3/4" />
    <div className="flex gap-2">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3 w-20" />
    </div>
  </div>
);

export default function DailyNewsResults({
  newsData,
  isLoading,
  onPageChange,
  currentPage,
  pageSize = 10,
}: DailyNewsResultsProps) {
  const [localNewsData, setLocalNewsData] = useState<NewsItem[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const initialLoadCompleteRef = useRef(false);

  // Reset state when component mounts
  useEffect(() => {
    setLocalNewsData([]);
    setHasMore(true);
    initialLoadCompleteRef.current = false;

    // Reset to page 1 only on initial mount, not on every re-render
    if (currentPage !== 1) {
      onPageChange(1);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Handle incoming data from props
  useEffect(() => {
    if (newsData && !isLoading) {
      if (currentPage === 1) {
        // For first page, replace existing data
        setLocalNewsData(newsData.results);
      } else {
        // For subsequent pages, append data
        setLocalNewsData((prevData) => {
          // Filter out duplicates by id
          const newItems = newsData.results.filter(
            (newItem) =>
              !prevData.some(
                (existingItem) => existingItem.news.id === newItem.news.id
              )
          );
          return [...prevData, ...newItems];
        });
      }
      setHasMore(newsData.next !== null);
      initialLoadCompleteRef.current = true;
    }
  }, [newsData, isLoading, currentPage]);

  // Setup intersection observer for infinite scrolling
  useEffect(() => {
    // Don't set up observer until initial data load is complete
    if (!initialLoadCompleteRef.current) return;

    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && hasMore) {
          onPageChange(currentPage + 1);
        }
      },
      { rootMargin: "200px" } // Start loading before element is fully visible
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [
    isLoading,
    hasMore,
    currentPage,
    onPageChange,
    initialLoadCompleteRef.current,
  ]);

  // Show loading skeletons for initial load
  if (isLoading && localNewsData.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 my-10 gap-8 md:gap-4">
        {Array.from({ length: pageSize }).map((_, index) => (
          <NewsCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  // Show no results message
  if (!isLoading && localNewsData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center my-40">
        <p className="text-xl font-semibold text-gray-700">No news found</p>
        <p className="text-gray-500 mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  // Map news type to MediaCard type
  const getMediaCardType = (newsType: string) => {
    const typeMap: Record<string, "video" | "audio" | "pdf"> = {
      video: "video",
      audio: "audio",
      pdf: "pdf",
    };
    return typeMap[newsType.toLowerCase()] || "text";
  };

  const handleShare = (news: NewsItem["news"]) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?news=${news.slug}`;
    navigator.clipboard.writeText(shareUrl);
    console.log("URL copied to clipboard:", shareUrl);
  };

  return (
    <div className="space-y-8 mt-8 md:mt-10 mb-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
        {localNewsData.map((item) => (
          <MediaCard
            key={`${item.news.id}-${item.news.slug}`}
            type={getMediaCardType(item.news.news_type)}
            title={item.news.title}
            date={format(new Date(item.news.date), "do MMM yyyy")}
            time={format(new Date(`2000-01-01T${item.news.time}`), "hh:mm a")}
            readTime={item.news.read_field}
            thumbnail={item.news.image || "/api/placeholder/400/300"}
            mediaUrl={item.news.video_url || item.news.file || ""}
            onShare={() => handleShare(item.news)}
            newsSlug={item.news.slug}
            languageType={item.news.language_type}
          />
        ))}
      </div>

      {isLoading && localNewsData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 my-10 gap-8 md:gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <NewsCardSkeleton key={`loading-${index}`} />
          ))}
        </div>
      )}

      {!hasMore && localNewsData.length > 0 && (
        <div className="flex justify-center my-8">
          <p className="text-gray-500">No more results</p>
        </div>
      )}

      {/* Invisible element for intersection observer */}
      <div ref={loadMoreRef} className="h-4" />
    </div>
  );
}
