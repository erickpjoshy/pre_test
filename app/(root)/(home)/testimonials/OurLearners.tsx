"use client";

import { useEffect, useState } from "react";
import SparkleButton from "@/components/shared/SparkleButton";
import { PiArrowRightBold } from "react-icons/pi";
import TestimonialGrid from "./TestimonialGrid";
import { useVideoTestimonials } from "@/services/api";
import { useRouter } from "next/navigation";

// Preserving the type from your existing code
export type MediaType = "image" | "video";

export interface Testimonial {
  id: number;
  name: string;
  title: string;
  mediaImage?: string;
  mediaUrl: string;
  mediaType: MediaType;
  words?: string;
  created_at?: string;
}

export interface TestimonialGridProps {
  offset: number;
  hiddenOnMobile: boolean;
  testimonials: Testimonial[];
  speed?: "fast" | "normal" | "slow";
  direction?: "up" | "down";
}

export default function OurLearners() {
  const router = useRouter();
  // Use the custom hook to fetch testimonials
  const { data: apiTestimonials, isLoading, error } = useVideoTestimonials();

  // State to hold the distributed testimonials
  const [testimonialGroups, setTestimonialGroups] = useState<{
    testimonials1: Testimonial[];
    testimonials2: Testimonial[];
    testimonials3: Testimonial[];
    testimonials4: Testimonial[];
  }>({
    testimonials1: [],
    testimonials2: [],
    testimonials3: [],
    testimonials4: [],
  });

  // Distribute testimonials across the four columns
  useEffect(() => {
    if (apiTestimonials && apiTestimonials.length > 0) {
      // First, sort by position (if needed)
      const sortedTestimonials = [...apiTestimonials].sort(
        (a, b) => parseInt(a.title) - parseInt(b.title)
      );

      // Distribute testimonials evenly across the four groups
      const groups = {
        testimonials1: [] as Testimonial[],
        testimonials2: [] as Testimonial[],
        testimonials3: [] as Testimonial[],
        testimonials4: [] as Testimonial[],
      };

      sortedTestimonials.forEach((testimonial, index) => {
        const groupIndex = index % 4;
        switch (groupIndex) {
          case 0:
            groups.testimonials1.push(testimonial);
            break;
          case 1:
            groups.testimonials2.push(testimonial);
            break;
          case 2:
            groups.testimonials3.push(testimonial);
            break;
          case 3:
            groups.testimonials4.push(testimonial);
            break;
        }
      });

      setTestimonialGroups(groups);
    }
  }, [apiTestimonials]);

  if (!isLoading && (!apiTestimonials || apiTestimonials.length === 0)) {
    return null;
  }
  return (
    <section className="discover-learning bg-white mt-4 md:mt-8 pt-8 md:pt-14 pb-0 md:pb-20 ">
      <div className="container mx-auto">
        <div className="flex items-center flex-col">
          <SparkleButton text="Success stories" border={false} />
          <p className="text-2xl sm:text-4xl font-medium mt-6">
            Hear It From Our Learners
          </p>
          <p className="text-sm text-center text-[#595959] font-normal mt-2 max-w-xs leading-6">
            Real stories of success and transformation, shared through words and
            videos.
          </p>
          <button
            className="flex items-center gap-2 mt-6 text-primary cursor-pointer"
            onClick={() => {
              router.push("/testimonials");
            }}
          >
            <p className="text-sm font-medium">View all</p>
            <PiArrowRightBold className="text-lg" />
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-20">Loading testimonials...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">
            Error loading testimonials. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)] ">
            <TestimonialGrid
              offset={0}
              hiddenOnMobile={false}
              testimonials={testimonialGroups.testimonials1}
              speed="slow"
              direction="up"
            />
            <TestimonialGrid
              offset={100}
              hiddenOnMobile={false}
              testimonials={testimonialGroups.testimonials2}
              speed="slow"
              direction="up"
            />
            <TestimonialGrid
              offset={50}
              hiddenOnMobile={true}
              testimonials={testimonialGroups.testimonials3}
              speed="slow"
              direction="up"
            />
            <TestimonialGrid
              offset={150}
              hiddenOnMobile={true}
              testimonials={testimonialGroups.testimonials4}
              speed="slow"
              direction="up"
            />
          </div>
        )}
      </div>
    </section>
  );
}
