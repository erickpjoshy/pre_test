"use client";
import React, { useState } from "react";
import Image from "next/image";
import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";
import DailyNewsVideoDialog from "./DailyNewsVideoDialog";
import { PiShareNetworkFill } from "react-icons/pi";
import { RiWhatsappFill } from "react-icons/ri";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import "../../styles/CustomAudioPlayer.css";
import { useRouter } from "next/navigation";
import { RWebShare } from "react-web-share";

interface MediaCardProps {
  type?: "video" | "audio" | "pdf";
  title: string;
  date: string;
  time: string;
  readTime: string;
  thumbnail?: string;
  mediaUrl?: string;
  onShare?: () => void;
  newsSlug?: string;
  languageType?: string;
}

const MediaCard: React.FC<MediaCardProps> = ({
  type = "pdf",
  title,
  date,
  time,
  readTime,
  thumbnail,
  mediaUrl,
  onShare,
  newsSlug,
  languageType,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [imgError, setImgError] = useState(false);
  const router = useRouter();

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const getIcon = () => {
    switch (type) {
      case "video":
        return <TbPlayerPlayFilled className="w-8 h-8 text-white" />;
      default:
        return null;
    }
  };

  const handleMediaClick = () => {
    if (type === "video") {
      setIsDialogOpen(true);
    } else if (type === "audio") {
      setIsPlaying(!isPlaying);
    }
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  const handleRouteNavigate = () => {
    if (newsSlug && languageType) {
      router.push(`/current-affairs/news-details/${newsSlug}/${languageType}`);
    }
  };

  const handleImageError = () => {
    setImgError(true);
  };

  const currentUrl = isClient ? window.location.href : '';

  return (
    <>
      <div className="w-full overflow-hidden bg-white rounded-xl shadow-lg flex flex-col">
        <div className="relative px-4">
          <div className="rounded-xl overflow-hidden">
            <div 
              className="w-full h-48 relative cursor-pointer"
              onClick={handleRouteNavigate}
            >
              <Image
                src={imgError ? "/assets/placeholder.jpg" : (thumbnail || "/assets/placeholder.jpg")}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                onError={handleImageError}
              />
            </div>
          </div>
          {type == "video" && (
            <button
              onClick={handleMediaClick}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                       bg-primary rounded-full p-2 shadow-lg hover:bg-primary/80 transition-colors"
              aria-label={`Play ${type}`}
            >
              {getIcon()}
            </button>
          )}
        </div>

        <div className="px-4 pt-4 md:pt-4 pb-4 md:pb-2">
          <p
            onClick={handleRouteNavigate}
            className="text-base font-semibold mb-2 line-clamp-2 cursor-pointer"
          >
            {title}
          </p>
          <div className="flex items-center text-sm text-gray-600 space-x-3 whitespace-nowrap">
            <span>{date}</span>
            <span className="border-l border-gray-300 h-4"></span>
            <span>{time}</span>
            <span className="border-l border-gray-300 h-4"></span>
            <span className="text-green-500">{readTime}</span>
          </div>
        </div>

        {type == "audio" && (
          <div className="pb-2 !px-3">
            <AudioPlayer
              src={mediaUrl}
              onPlay={() => console.log("Playing...")}
              onPause={() => console.log("Paused")}
              showJumpControls={false}
              showDownloadProgress={false}
              showFilledVolume={false}
              customVolumeControls={[]}
              customAdditionalControls={[]}
              customIcons={{
                play: <TbPlayerPlayFilled className="text-primary text-2xl" />,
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

        <div className="px-4 pb-3 flex justify-start items-center gap-4 mt-auto">
          <RWebShare
            data={{
              url: currentUrl,
              title: title,
              text: "Check out this news",
            }}
            onClick={() => onShare && onShare()}
          >
            <button className="text-sm text-gray-600 hover:text-gray-800">
              <PiShareNetworkFill className="w-6 h-6 text-gray-500" />
            </button>
          </RWebShare>
          <span className="border-l border-gray-300 h-6"></span>
          <button
            onClick={() => {
              const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
                `Check out this news: ${title} - ${currentUrl}`
              )}`;
              window.open(whatsappUrl, "_blank");
            }}
          >
            <RiWhatsappFill className="w-6 h-6 text-green-500" />
          </button>
        </div>
      </div>

      {/* Video Dialog */}
      <DailyNewsVideoDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        videoUrl={mediaUrl as string}
      />
    </>
  );
};

export default MediaCard;