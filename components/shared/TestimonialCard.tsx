import React from "react";
import { IoPlayOutline } from "react-icons/io5";

interface TestimonialCardProps {
  name: string;
  title: string;
  mediaImage?: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  className?: string;
  onPlayClick: (mediaUrl: string) => void;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  title,
  mediaImage,
  mediaUrl,
  mediaType = "image",
  className = "",
  onPlayClick,
}) => {
  return (
    <div
      className={`relative w-full h-[16rem]  md:h-[25rem] rounded-2xl border border-primary overflow-hidden bg-primary ${className}`}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Media content */}
      {mediaType === "video" ? (
        <>
          <img
            src={mediaImage}
            alt={`${name}'s profile`}
            className="w-full h-full object-cover"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center cursor-pointer hover:bg-teal-600 transition-colors"
              onClick={() => onPlayClick(mediaUrl)}
              role="button"
              aria-label="Play video"
            >
              <IoPlayOutline className="w-6 h-6 text-white pl-1" />
            </div>
          </div>
        </>
      ) : (
        <img
          src={mediaImage}
          alt={`${name}'s profile`}
          className="w-full h-full object-cover"
        />
      )}

      {/* Text content */}
      <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 text-white">
        <p className="text-sm md:text-2xl font-medium">{name}</p>
        <p className="text-xs md:text-sm text-gray-200">{title}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
