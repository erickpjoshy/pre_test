import BlogGroup from "../../BlogGroup";
import { fetchBlogByAuthor } from "@/services/api";
import { QueryClient, dehydrate } from "@tanstack/react-query";

interface Blog {
  id: string;
  title: string;
  text_editor: string;
  author_name: string;
  date: string;
}
  
interface AuthorBlogsSEOProps { 
  authorBlogs?: Blog[];
}

const AuthorBlogsSEO = ({ authorBlogs }: AuthorBlogsSEOProps) => {
  if (!authorBlogs) return null;

  return (
    <div className="sr-only" aria-hidden="true">
      {authorBlogs?.map((blog, index) => (
        <div key={`${blog.id}-${index}`}>
          <p>Blog Title: {blog.title}</p>
          <div>
            Blog Description:
            <div dangerouslySetInnerHTML={{ __html: blog.text_editor }} />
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

interface AuthorBlogsProps {
  params: Promise<{
    author_slug: string;
  }>;
}

export default async function AuthorBlogs({ params }: AuthorBlogsProps) {
  // Await the params Promise
  const resolvedParams = await params;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["blogByAuthor", resolvedParams.author_slug],
      queryFn: () => fetchBlogByAuthor(resolvedParams.author_slug),
    });
  } catch (error) {
    console.error("Error prefetching author blogs:", error);
    // Handle error appropriately
  }

  const authorBlogs = queryClient.getQueryData<Blog[]>([
    "blogByAuthor",
    resolvedParams.author_slug,
  ]);

  return (
    <div>
      <AuthorBlogsSEO authorBlogs={authorBlogs} />
      <BlogGroup 
        author_slug={resolvedParams.author_slug} 
        dehydratedState={dehydrate(queryClient)}
      />
    </div>
  );
}