"use client";

import { HydrationBoundary } from "@tanstack/react-query";
import BlogDetails from "./BlogDetails";
import { useBlogDetails } from "@/services/api";

interface BlogDetailsPageContainerProps {
  slug: string;
  dehydratedState?: any;
}

export default function BlogDetailsPageContainer({
  slug,
  dehydratedState,
}: BlogDetailsPageContainerProps) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <BlogDetailsContent slug={slug} />
    </HydrationBoundary>
  );
}

function BlogDetailsContent({ slug }: { slug: string }) {
  const { data: blogDetails } = useBlogDetails(slug);

  if (!blogDetails) return <div>Blog not found</div>;

  return (
    <div>
      <BlogDetails blogData={blogDetails} />
    </div>
  );
}
