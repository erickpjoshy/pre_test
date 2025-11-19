import { QueryClient, dehydrate } from "@tanstack/react-query";
// import { fetchAllBlogs } from "@/services/api";
import BlogsContainer from "./BlogsContainer";

export default async function Blogs() {
  const queryClient = new QueryClient();

  // await Promise.all([
  //   queryClient.prefetchQuery({
  //     queryKey: ["allBlogs"],
  //     queryFn: fetchAllBlogs,
  //   }),
  // ]);
  return (
    <div>
      <BlogsContainer dehydratedState={dehydrate(queryClient)} />
    </div>
  );
}
