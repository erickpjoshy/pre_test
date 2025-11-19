"use client";

import BlogLayout from "./BlogLayout";
import { fetchAllBlogs, useAllBlogs } from "@/services/api";
import { HydrationBoundary } from "@tanstack/react-query";
import BlogLayoutSkeleton from "./BlogLayoutSkeleton";

export default function BlogsContainer({
  dehydratedState,
}: {
  dehydratedState: any;
}) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <BlogContent />
    </HydrationBoundary>
  );
}

function BlogContent() {
  const { data: blogs, isLoading } = useAllBlogs();
  return (
    <div>
      <div className="container mx-auto py-4">
        <div className="flex flex-col items-center justify-center mb-6">
          <p className="text-2xl md:text-4xl font-sans font-semibold relative text-primary">
            Blogs
          </p>

          <h1 className="text-center text-sm md:text-base mt-4 w-[90%] md:w-[38%]">
            Discover our latest articles, tips, and insights across a variety of
            topics to inspire, inform, and keep you updated.
          </h1>
        </div>
      </div>
      {isLoading ? <BlogLayoutSkeleton /> : <BlogLayout blogs={blogs} />}
    </div>
  );
}
