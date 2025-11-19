import BlogGroup from "../../BlogGroup";
import { fetchBlogByTag } from "@/services/api";
import { QueryClient, dehydrate } from "@tanstack/react-query";

interface Blog {
  id: string;
  title: string;
  text_editor: string;
  author_name: string;
  date: string;
}

interface TagBlogsSEOProps {
  tagBlogs?: Blog[];
}

const TagBlogsSEO = ({ tagBlogs }: TagBlogsSEOProps) => {
  return (
    <div className="sr-only" aria-hidden="true">
      {tagBlogs?.map((blog, index) => (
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

interface TagBlogsProps {
  params: Promise<{
    tagName: string;
  }>;
}

export default async function TagBlogs({ params }: TagBlogsProps) {

  const resolvedParams = await params;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["blogByTag", resolvedParams.tagName],
      queryFn: () => fetchBlogByTag(resolvedParams.tagName),
    });
  } catch (error) {
    console.error("Error prefetching tag blogs:", error);
    // Handle error appropriately
  }

  const tagBlogs = queryClient.getQueryData<Blog[]>([
    "blogByTag",
    resolvedParams.tagName,
  ]);

  return (
    <div>
      <TagBlogsSEO tagBlogs={tagBlogs} />
      <BlogGroup
        tagName={resolvedParams.tagName}
        dehydratedState={dehydrate(queryClient)}
      />
    </div>
  );
}
