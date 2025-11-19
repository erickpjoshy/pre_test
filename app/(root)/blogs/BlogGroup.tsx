'use client';
import {
  useBlogByAuthor,
  useBlogByCategory,
  useBlogByTag,
} from '@/services/api';
import BlogCard from '@/components/shared/BlogCard';
import { HydrationBoundary } from '@tanstack/react-query';
import { TbBrandBlogger } from 'react-icons/tb';
import { FaFacebook } from 'react-icons/fa';
import { AiFillInstagram } from 'react-icons/ai';

interface BlogTag {
  id: string;
  tag: string;
}

interface BlogAuthor {
  author_name: string;
  author_slug: string;
  author_profile_picture: string;
}

interface BlogCategory {
  category_name: string;
}

interface Blog {
  id: string;
  image: string;
  image_big: string;
  title: string;
  meta_title: string;
  author_name: string;
  author_profile_picture: string;
  author_slug: string;
  date: string;
  text_editor: string;
  slug: string;
  alt: string;
  category?: string;
  tags: BlogTag[];
  meta_desc: string;
}

interface BlogGroupProps {
  categoryName?: string | null;
  author_slug?: string | null;
  tagName?: string | null;
  dehydratedState?: any;
}

export default function BlogGroup({
  categoryName = null,
  author_slug = null,
  tagName = null,
  dehydratedState = null,
}: BlogGroupProps) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <BlogContent
        categoryName={categoryName}
        author_slug={author_slug}
        tagName={tagName}
      />
    </HydrationBoundary>
  );
}

function BlogContent({
  categoryName,
  author_slug,
  tagName,
}: Omit<BlogGroupProps, 'dehydratedState'>) {
  const decodedCategoryName = categoryName
    ? decodeURIComponent(categoryName)
    : null;
  const decodedTagName = tagName ? decodeURIComponent(tagName) : null;

  const {
    data: authorBlogs,
    isLoading: isAuthorLoading,
    isError: isAuthorError,
  } = useBlogByAuthor(author_slug || '');

  const {
    data: categoryBlogs,
    isLoading: isCategoryLoading,
    isError: isCategoryError,
  } = useBlogByCategory(decodedCategoryName || '');

  const {
    data: tagBlogs,
    isLoading: isTagLoading,
    isError: isTagError,
  } = useBlogByTag(decodedTagName || '');

  const isLoading = isAuthorLoading || isCategoryLoading || isTagLoading;
  const isError = isAuthorError || isCategoryError || isTagError;
  const blogs = authorBlogs || categoryBlogs || tagBlogs || [];

  const getHeaderTitle = (): string => {
    if (author_slug && blogs.length > 0) {
      return blogs[0].author_name;
    }
    if (decodedCategoryName && blogs.length > 0 && blogs[0].category) {
      return blogs[0].category;
    }
    if (decodedTagName) {
      return decodedTagName;
    }
    return '';
  };

  return (
    <div className="container mx-auto mt-4">
      {/* Header Section */}
      <div className="flex flex-col items-center justify-center mb-6 md:mb-12">
        <p className="text-sm text-primary font-sans font-semibold mb-2">
          Blogs
        </p>
        <p className="text-2xl md:text-4xl font-sans font-semibold relative">
          {getHeaderTitle()}
        </p>
      </div>

      {/* Blog Listing Section */}
      <div className="flex flex-col gap-14">
        {!isLoading && !isError && blogs.length > 0
          ? blogs.map((blog: Blog) => (
              <BlogCard
                key={blog.id}
                image={blog.image}
                title={blog.title}
                author={blog.author_name}
                author_slug={blog.author_slug}
                date={new Date(blog.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                description={blog.text_editor}
                path={`/blog/${blog.slug}`}
                alt={blog.alt}
                author_image={blog.author_profile_picture}
              />
            ))
          : !isLoading &&
            !isError && (
              <div className="flex items-center justify-center mt-36 md:mt-40">
                <p className="text-center text-xl">
                  No blogs available for this filter
                </p>
              </div>
            )}
      </div>
    </div>
  );
}
