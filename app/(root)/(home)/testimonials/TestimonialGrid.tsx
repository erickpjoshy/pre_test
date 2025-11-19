"use client";

import { cn } from "@/lib/utils";
import React, { useEffect } from "react";
import TestimonialCard from "@/components/shared/TestimonialCard";
import "@/styles/InfiniteScroll.css";
import VideoDialog from "@/components/shared/VideoDialog";

type MediaType = "image" | "video";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  mediaImage?: string;
  mediaUrl: string;
  mediaType: MediaType;
}

interface TestimonialGridProps {
  direction?: "up" | "down";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
  offset?: number;
  hiddenOnMobile?: boolean;
  testimonials?: Testimonial[];
}

const TestimonialGrid = ({
  direction = "up",
  speed = "normal",
  pauseOnHover = true,
  className,
  offset = 0,
  hiddenOnMobile = false,
  testimonials = [],
}: TestimonialGridProps) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  const [currentVideoUrl, setCurrentVideoUrl] = React.useState("");
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  useEffect(() => {
    addAnimation();
  }, [testimonials]);

  const addAnimation = () => {
    if (containerRef.current) {
      getDirection();
      getSpeed();
    }
  };

  const getDirection = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "up" ? "forwards" : "reverse"
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      const duration =
        speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s";
      containerRef.current.style.setProperty("--animation-duration", duration);
      containerRef.current.style.setProperty("--animation-delay", "-10s");
    }
  };

  const handlePlayClick = (mediaUrl: string) => {
    setCurrentVideoUrl(mediaUrl);
    setIsDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  // Duplicate testimonials multiple times for seamless scrolling
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 h-[80vh] md:h-screen overflow-hidden",
        hiddenOnMobile ? "hidden md:block" : "block",
        className
      )}
      style={{ paddingTop: `${offset}px` }}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex flex-col min-h-full shrink-0 gap-6 md:gap-8 w-full flex-nowrap",
          duplicatedTestimonials.length > 0 && "animate-scroll-vertical",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {duplicatedTestimonials.map((testimonial, index) => (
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
      </ul>

      {/* Video Dialog */}
      <VideoDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        videoUrl={currentVideoUrl}
      />
    </div>
  );
};

export default TestimonialGrid;