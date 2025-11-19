"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BreadCrumb from "@/components/shared/BreadCrumb";
import DailyNewsVideoDialog from "@/components/shared/DailyNewsVideoDialog";
import { LuDownload } from "react-icons/lu";
import { PiShareNetworkFill } from "react-icons/pi";
import { RiWhatsappFill } from "react-icons/ri";
import AudioPlayer from "react-h5-audio-player";
import { TbPlayerPlayFilled, TbPlayerPauseFilled } from "react-icons/tb";
import { useNewsDetails } from "@/services/api";
import { RWebShare } from "react-web-share";
import { Skeleton } from "@/components/ui/skeleton";

interface NewsDetail {
  id: number;
  language_type: string;
  main_category_slug: string | null;
  news_type: string;
  file: string;
  video_url: string | null;
  date: string;
  time: string;
  read_field: string;
  title: string;
  description: string;
  slug: string;
  image?: string;
  optional_audio?: string | null;
  optional_pdf?: string | null;
  optional_video?: string | null;
}

interface DailyNewsDetailsProps {
  newsSlug: string;
  language_type: string;
}

export default function DailyNewsDetails({
  newsSlug,
  language_type,
}: DailyNewsDetailsProps) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mediaUrl, setMediaUrl] = useState("");
  const [type, setType] = useState<"video" | "audio" | "pdf" | "">("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const {
    data: newsData,
    isLoading,
    isError,
  } = useNewsDetails(newsSlug, language_type);

  useEffect(() => {
    if (newsData?.news_detail?.news_type) {
      switch (newsData.news_detail.news_type) {
        case "audio":
          setType("audio");
          break;
        case "video":
          setType("video");
          break;
        case "pdf":
          setType("pdf");
          break;
        default:
          setType("");
          break;
      }
    }
  }, [newsData]);

  const handleMediaClick = (url: string) => {
    setMediaUrl(url);
    setIsDialogOpen(true);
  };

  const handleDialogOpenChange = (isOpen: boolean) => {
    setIsDialogOpen(isOpen);
  };

  const getIcon = () => {
    return <TbPlayerPlayFilled className="text-white text-2xl" />;
  };

  const getTruncatedTitle = (title: string) => {
    if (!isClient) return title;

    const maxLength = window.innerWidth <= 768 ? 15 : 50;
    return title.length > maxLength
      ? title.substring(0, maxLength) + "..."
      : title;
  };

  const getShareUrl = (slug: string, lang: string) => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/current-affairs/news-details/${slug}/${lang}`;
    }
    return "";
  };

  if (isLoading)
    return (
      <div className="container mx-auto">
        <div className="w-full">
          <p className="text-4xl font-medium mb-4 mt-10">Daily News</p>
          <div className="mb-8">
            <Skeleton className="h-6 w-64" />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-y-0 md:gap-x-10 mb-20 md:mb-10">
          {/* Main Content Section */}
          <div className="flex flex-col gap-5 col-span-2">
            {/* Image Skeleton */}
            <Skeleton className="w-full h-[18rem] md:h-[24rem] rounded-2xl" />

            {/* Audio Player Skeleton */}
            <div className="py-2 md:py-4">
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>

            {/* Title Skeleton */}
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-3/4" />
            </div>

            {/* Download Button Skeleton */}
            <Skeleton className="h-10 w-36 rounded-lg" />

            {/* Date and Time Info Skeleton */}
            <div className="flex items-center space-x-3">
              <Skeleton className="h-4 w-20" />
              <div className="border-l border-gray-300 h-4"></div>
              <Skeleton className="h-4 w-16" />
              <div className="border-l border-gray-300 h-4"></div>
              <Skeleton className="h-4 w-24" />
            </div>

            {/* Share Buttons Skeleton */}
            <div className="flex items-center gap-4">
              <Skeleton className="h-6 w-6 rounded-full" />
              <div className="border-l border-gray-300 h-6"></div>
              <Skeleton className="h-6 w-6 rounded-full" />
            </div>

            {/* Content Skeleton */}
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>

          {/* Recommended News Section */}
          <div className="col-span-1">
            <p className="mb-4 text-lg font-semibold">Recommended News</p>
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 rounded-2xl overflow-hidden shadow-md p-4 border"
                >
                  {/* Title Skeleton */}
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-3/4" />
                  </div>

                  {/* Date and Time Info Skeleton */}
                  <div className="flex items-center space-x-3">
                    <Skeleton className="h-4 w-16" />
                    <div className="border-l border-gray-300 h-4"></div>
                    <Skeleton className="h-4 w-12" />
                    <div className="border-l border-gray-300 h-4"></div>
                    <Skeleton className="h-4 w-20" />
                  </div>

                  {/* Share Buttons Skeleton */}
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-6 w-6 rounded-full" />
                    <div className="border-l border-gray-300 h-6"></div>
                    <Skeleton className="h-6 w-6 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  if (isError) return <div>Error fetching news details</div>;
  if (!newsData) return <div>No news data available</div>;

  const { news_detail, recommended_news } = newsData;
  const hasRecommendedNews = recommended_news && recommended_news.length > 0;

  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4 mt-10">Daily News</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            {
              name: "Daily News",
              path: `/current-affairs/daily-news/${
                news_detail.main_category_slug || ""
              }`,
            },
            {
              name: getTruncatedTitle(news_detail.title),
              path: `/current-affairs/news-details/${newsSlug}/${language_type}`,
            },
          ]}
        />
      </div>
      <div
        className={`mt-8 grid grid-cols-1 ${
          hasRecommendedNews ? "md:grid-cols-3" : "md:grid-cols-1"
        } gap-y-8 md:gap-y-0 md:gap-x-10 mb-20 md:mb-10`}
      >
        {/* Main Content Section */}
        <div
          className={`flex flex-col gap-5 ${
            hasRecommendedNews ? "col-span-2" : "col-span-1"
          }`}
        >
          <div className="w-full h-[18rem] md:h-[24rem] rounded-2xl overflow-hidden relative">
            <img
              src={news_detail?.image}
              alt={news_detail?.title}
              className="w-full h-full object-cover"
            />
            {/* Primary Video */}
            {type === "video" && news_detail.video_url && (
              <>
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div>
                <button
                  onClick={() => handleMediaClick(news_detail.video_url!)}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                           bg-primary rounded-full p-4 shadow-lg hover:bg-primary/80 transition-colors"
                  aria-label="Play video"
                >
                  {getIcon()}
                </button>
              </>
            )}
            {/* Optional Video */}
            {news_detail.optional_video && (
              <>
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div>
                <button
                  onClick={() => handleMediaClick(news_detail.optional_video!)}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                           bg-primary rounded-full p-4 shadow-lg hover:bg-primary/80 transition-colors"
                  aria-label="Play optional video"
                >
                  {getIcon()}
                </button>
              </>
            )}
          </div>

          {/* Primary Audio */}
          {type === "audio" && news_detail.file && (
            <div className="!px-0 py-2 md:py-4">
              <AudioPlayer
                src={news_detail.file}
                showJumpControls={false}
                showDownloadProgress={false}
                showFilledVolume={false}
                customVolumeControls={[]}
                customAdditionalControls={[]}
                customIcons={{
                  play: (
                    <TbPlayerPlayFilled className="text-primary text-2xl" />
                  ),
                  pause: (
                    <TbPlayerPauseFilled className="text-primary text-2xl" />
                  ),
                }}
                layout="horizontal-reverse"
                className="w-full bg-transparent"
                style={{
                  backgroundColor: "transparent",
                  boxShadow: "none",
                }}
              />
            </div>
          )}

          {/* Optional Audio */}
          {news_detail.optional_audio && (
            <div className="!px-0 py-2 md:py-4">
              <AudioPlayer
                src={news_detail.optional_audio}
                showJumpControls={false}
                showDownloadProgress={false}
                showFilledVolume={false}
                customVolumeControls={[]}
                customAdditionalControls={[]}
                customIcons={{
                  play: (
                    <TbPlayerPlayFilled className="text-primary text-2xl" />
                  ),
                  pause: (
                    <TbPlayerPauseFilled className="text-primary text-2xl" />
                  ),
                }}
                layout="horizontal-reverse"
                className="w-full bg-transparent"
                style={{
                  backgroundColor: "transparent",
                  boxShadow: "none",
                }}
              />
            </div>
          )}

          <p className="text-xl md:text-3xl font-semibold leading-[2rem] md:leading-[2.7rem]">
            {news_detail.title}
          </p>

          {/* Primary PDF */}
          {type === "pdf" && news_detail.file && (
            <div className="pb-2">
              <a href={news_detail.file} download>
                <button className="border border-primary text-primary flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-lg">
                  <p className="text-sm">Download File</p>
                  <LuDownload />
                </button>
              </a>
            </div>
          )}

          {/* Optional PDF */}
          {news_detail.optional_pdf && (
            <div className="pb-2">
              <a href={news_detail.optional_pdf} download>
                <button className="border border-primary text-primary flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-lg">
                  <p className="text-sm">Download File</p>
                  <LuDownload />
                </button>
              </a>
            </div>
          )}

          <div className="flex items-center text-sm text-gray-600 space-x-3 whitespace-nowrap">
            <span>{news_detail.date}</span>
            <span className="border-l border-gray-300 h-4"></span>
            <span>{news_detail.time}</span>
            <span className="border-l border-gray-300 h-4"></span>
            <span className="text-green-500">{news_detail.read_field}</span>
          </div>

          <div className="flex justify-start items-center gap-4">
            <div onClick={(e) => e.stopPropagation()}>
              <RWebShare
                data={{
                  url: getShareUrl(news_detail.slug, news_detail.language_type),
                  title: news_detail.title,
                  text: "Check out this news",
                }}
              >
                <button className="text-sm text-gray-600 hover:text-gray-800 flex gap-2 items-center cursor-pointer">
                  <PiShareNetworkFill className="w-6 h-6 text-gray-500" />
                  <p>Share</p>
                </button>
              </RWebShare>
            </div>
            <span className="border-l border-gray-300 h-6"></span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
                  `Check out this news: ${getShareUrl(
                    news_detail.slug,
                    news_detail.language_type
                  )}`
                )}`;
                window.open(whatsappUrl, "_blank");
              }}
              className="cursor-pointer"
            >
              <RiWhatsappFill className="w-6 h-6 text-green-500" />
            </button>
          </div>

          <div
            className="text-sm text-secondary_text font-normal leading-7 text-editor"
            dangerouslySetInnerHTML={{ __html: news_detail.description }}
          />

          <div className="w-full bg-primary rounded-2xl overflow-hidden px-6 py-4 sm:py-10 relative">
            <div className="flex flex-col gap-2 sm:gap-4">
              <p className="text-xl sm:text-4xl text-white font-semibold">
                Daily Quiz!
              </p>
              <p className="text-[10px] sm:text-sm text-white w-[64%] sm:w-[50%]">
                Boost your brainpower and challenge yourself with fun, new
                questions every day. Win points and climb the leaderboard!
              </p>
              <button
                className="text-xs sm:text-base bg-white text-primary font-semibold py-2 px-4 rounded-lg max-w-[8rem] sm:max-w-[14rem] w-full cursor-pointer"
                onClick={() => {
                  router.push("/quiz-category");
                }}
              >
                Join Now
              </button>
            </div>

            <div>
              <div className="absolute right-[1rem] sm:right-[6rem] top-1/2 z-10 -translate-y-1/2">
                <div className="h-14 sm:h-28 w-24 sm:w-52 ">
                  <img
                    src="/assets/quiz/quizicon.webp"
                    alt="quiz"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="bg-white/20 absolute top-0 -right-24 w-64 h-60 rounded-full"></div>
              <div className="bg-white/10 absolute -top-2 -right-24 w-80 h-64 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Recommended News Section */}
        {hasRecommendedNews && (
          <div className="col-span-1">
            <p className="mb-4 text-lg font-semibold text-gray-900">
              Recommended News
            </p>
            <div className="flex flex-col gap-3">
              {recommended_news.map((news: NewsDetail) => (
                <div
                  key={news.id}
                  className="flex flex-col gap-3 rounded-2xl overflow-hidden shadow-md p-4 border cursor-pointer"
                  onClick={() =>
                    router.push(
                      `/current-affairs/news-details/${news.slug}/${news.language_type}`
                    )
                  }
                >
                  <p className="text-base font-semibold line-clamp-2">
                    {news.title}
                  </p>
                  <div className="flex items-center text-sm text-gray-600 space-x-3 whitespace-nowrap">
                    <span>{news.date}</span>
                    <span className="border-l border-gray-300 h-4"></span>
                    <span>{news.time}</span>
                    <span className="border-l border-gray-300 h-4"></span>
                    <span className="text-green-500">{news.read_field}</span>
                  </div>
                  <div className="flex justify-start items-center gap-4">
                    <div onClick={(e) => e.stopPropagation()}>
                      <RWebShare
                        data={{
                          url: getShareUrl(news.slug, news.language_type),
                          title: news.title,
                          text: "Check out this news",
                        }}
                      >
                        <button className="text-sm text-gray-600 hover:text-gray-800 flex gap-2 items-center cursor-pointer">
                          <PiShareNetworkFill className="w-6 h-6 text-gray-500" />
                          <p>Share</p>
                        </button>
                      </RWebShare>
                    </div>

                    <span className="border-l border-gray-300 h-6"></span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
                          `Check out this news: ${getShareUrl(
                            news.slug,
                            news.language_type
                          )}`
                        )}`;
                        window.open(whatsappUrl, "_blank");
                      }}
                      className="cursor-pointer"
                    >
                      <RiWhatsappFill className="w-6 h-6 text-green-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <DailyNewsVideoDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        videoUrl={mediaUrl}
      />
    </div>
  );
}
