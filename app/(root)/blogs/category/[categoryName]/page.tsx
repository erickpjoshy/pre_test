import BlogGroup from "../../BlogGroup";
import { fetchBlogByCategory } from "@/services/api";
import { QueryClient, dehydrate } from "@tanstack/react-query";

interface Blog {
  id: string;
  title: string;
  text_editor: string;
  author_name: string;
  date: string;
}

interface CategoryBlogsSEOProps {
  categoryBlogs?: Blog[];
}

// CategoryBlogsSEO as a local component (not exported)
const CategoryBlogsSEO = ({ categoryBlogs }: CategoryBlogsSEOProps) => {
  if (!categoryBlogs) return null;

  return (
    <div className="sr-only" aria-hidden="true">
      {categoryBlogs?.map((blog, index) => (
        <div key={`${blog.id}-${index}`}>
          <p>Blog Title: {blog.title}</p>
          <div>
            Blog Description:
            <div dangerouslySetInnerHTML={{ __html: blog.text_editor }} />{" "}
          </div>
          <p>Blog Author: {blog.author_name}</p>
          <p>
            Blog Date:{" "}
            {new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      ))}
    </div>
  );
};

interface CategoryBlogsProps {
  params: Promise<{
    categoryName: string;
  }>;
}

export default async function CategoryBlogs({ params }: CategoryBlogsProps) {

  const resolvedParams = await params;
  const queryClient = new QueryClient();
  try {
    await queryClient.prefetchQuery({
      queryKey: ["blogByCategory", resolvedParams.categoryName],
      queryFn: () => fetchBlogByCategory(resolvedParams.categoryName),
    });
  } catch (error) {
    console.error("Error prefetching category blogs:", error);
    // Handle error appropriately
  }

  const categoryBlogs = queryClient.getQueryData<Blog[]>([
    "blogByCategory",
    resolvedParams.categoryName,
  ]);

  return (
    <div>
      <CategoryBlogsSEO categoryBlogs={categoryBlogs} />
      <BlogGroup
        categoryName={resolvedParams.categoryName}
        dehydratedState={dehydrate(queryClient)}
      />
    </div>
  );
}
