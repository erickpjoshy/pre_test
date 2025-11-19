// FilterBar.tsx
"use client";
import React, { useState } from "react";
import { IoIosFlash } from "react-icons/io";
import { RxMagnifyingGlass } from "react-icons/rx";
import { useSearchBlogs, useBlogCategories } from "@/services/api";
import "./Blog.css";
import { useRouter } from "next/navigation";
import { PiArrowRight } from "react-icons/pi";

interface BlogTag {
  id: number;
  tag: string;
}

interface Blog {
  id: number;
  slug: string;
  title: string;
  tags: BlogTag[];
  category: string;
}

interface BlogData extends Array<Blog> {}

interface Category {
  id: number;
  slug: string;
  name: string;
}

interface ApiError {
  message: string;
}

interface FilterBarProps {
  blogsData: BlogData;
  onFilterSelect?: () => void;
}

const FilterBar = ({ blogsData, onFilterSelect }: FilterBarProps) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useBlogCategories();
  const { mutate: searchBlogs, data: searchResults } = useSearchBlogs();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (term) {
      searchBlogs(term);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleNavigation = (path: string) => {
    router.push(path);
    onFilterSelect?.();
    setSearchTerm(""); // Optional: clear search on navigation
    setShowDropdown(false);
  };

  if (categoriesError) {
    return (
      <div>
        Error loading categories: {(categoriesError as ApiError).message}
      </div>
    );
  }

  // Only show categories if data exists and is non-empty
  const categories =
    categoriesData && categoriesData.length > 0 ? categoriesData : null;

  // Recent posts: up to 4, only if blogsData has content
  const recentPosts =
    blogsData && blogsData.length > 0
      ? blogsData.slice(0, Math.min(4, blogsData.length)).map((blog: Blog) => ({
          id: blog.id,
          slug: blog.slug,
          title: blog.title,
        }))
      : null;

  // Unique tags from blogsData
  const tags =
    blogsData && blogsData.length > 0
      ? blogsData
          .flatMap((blog: Blog) => blog.tags || [])
          .filter(
            (tag, index, self) =>
              tag && self.findIndex((t) => t?.id === tag.id) === index
          )
      : null;

  return (
    <aside className="flex flex-col space-y-6">
      {/* Search - always shown */}
      <div className="bg-gray-100 rounded-xl px-6 py-4 relative">
        <p className="font-sans mb-2 text-xl text-black">Search</p>

        <div className="border-b border-[#93939363] flex flex-row items-start mb-1">
          <RxMagnifyingGlass size={25} className="text-primary" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pb-2 ml-2 font-light text-sm mt-[2px] bg-transparent text-black !outline-none focus:ring-0 focus:outline-none border-none"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {showDropdown && (
          <div className="custom-scrollbar absolute left-0 bg-gray-100 border border-[#93939363] rounded-b-xl w-full mt-2 max-h-40 overflow-y-auto z-10">
            {searchResults && searchResults.length > 0 ? (
              searchResults.map((result) => (
                <div
                  key={result.id}
                  className="p-2 hover:bg-gray-200 cursor-pointer text-black text-sm md:text-base"
                  onClick={() => {
                    handleNavigation(`/blog/${result.slug}`);
                  }}
                >
                  {result.title}
                </div>
              ))
            ) : (
              <div className="p-2 text-center text-black text-sm md:text-base">No results found</div>
            )}
          </div>
        )}
      </div>

      {/* Categories - only if available */}
      {categories && (
        <div className="bg-gray-100 rounded-2xl p-6">
          <p className="font-sans mb-2 text-xl text-black">Categories</p>
          <ul className="space-y-2">
            {categories.map((category: Category, index: number) => (
              <li key={category.id}>
                <div
                  onClick={() =>
                    handleNavigation(`/blogs/category/${category.name}`)
                  }
                  className={`flex flex-row items-center justify-between gap-2 pt-2.5 pb-4 cursor-pointer text-black text-sm md:text-base ${
                    index === categories.length - 1
                      ? ""
                      : "border-b border-[#93939363]"
                  }`}
                >
                  <p className="hover:underline font-light">{category.name}</p>
                  <PiArrowRight size={20} className="text-primary" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recent Posts - only if available */}
      {recentPosts && recentPosts.length > 0 && (
        <div className="bg-gray-100 rounded-2xl p-6">
          <p className="font-sans mb-2 text-xl text-black">Recent Posts</p>
          <ul className="space-y-2">
            {recentPosts.map((post, index: number) => (
              <li key={post.id}>
                <div
                  className={`flex flex-row items-center justify-between pt-2.5 pb-4 cursor-pointer ${
                    index === recentPosts.length - 1
                      ? ""
                      : "border-b border-[#93939363]"
                  }`}
                >
                  <p
                    onClick={() => handleNavigation(`/blog/${post.slug}`)}
                    className="hover:underline text-black text-sm md:text-base"
                  >
                    {post.title}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tags - only if available */}
      {tags && tags.length > 0 && (
        <div className="bg-gray-100 rounded-2xl p-6">
          <p className="mb-6 text-black">Tags</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag.id}
                onClick={() =>
                  handleNavigation(`/blogs/tag/${encodeURIComponent(tag.tag)}`)
                }
                className="px-4 py-1 text-sm cursor-pointer border-[0.5px] border-primary/50 rounded-md hover:border-primary hover:bg-primary/5 transition-all duration-300 text-black"
              >
                {tag.tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default FilterBar;
