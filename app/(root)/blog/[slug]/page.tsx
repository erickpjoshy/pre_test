import { QueryClient, dehydrate } from "@tanstack/react-query";
import BlogDetailsPageContainer from "./BlogDetailsPageContainer";
// import { fetchBlogDetails } from "@/services/api";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailsPage({ params }: PageProps) {
  // Await the params Promise
  const resolvedParams = await params;
  const queryClient = new QueryClient();

  // try {
  //   await queryClient.prefetchQuery({
  //     queryKey: ["blogDetails", resolvedParams.slug],
  //     queryFn: () => fetchBlogDetails(resolvedParams.slug),
  //   });
  // } catch (error) {
  //   console.error("Error prefetching blog details:", error);
  // }

  return (
      <BlogDetailsPageContainer
        slug={resolvedParams.slug}
        dehydratedState={dehydrate(queryClient)}
      />
  );
}
