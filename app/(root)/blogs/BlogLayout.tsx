// BlogLayout.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX } from "react-icons/fi";
import FilterBar from "./FilterBar";
import BlogCard from "@/components/shared/BlogCard";

export default function BlogLayout({ blogs }: any) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  if (!blogs || blogs.length === 0) {
    return (
      <div className="container mx-auto text-center py-20">
        <p className="text-2xl font-bold">No blogs available</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto pb-20">
      {/* Mobile Filter Button */}
      <div className="md:hidden flex justify-sart mb-4 ">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-black rounded-lg hover:bg-gray-700 transition-colors"
        >
          <FiFilter size={20} />
          <span>Filters</span>
        </button>
      </div>

      <div className="flex flex-col md:grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Blog Cards */}
        <div className="md:col-span-3 flex flex-col gap-6">
          {blogs?.map((blog: any) => (
            <BlogCard
              key={blog?.id}
              image={blog?.image}
              title={blog?.title}
              author={blog?.author_name}
              author_image={blog?.author_profile_picture}
              author_slug={blog?.author_slug}
              date={new Date(blog?.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              description={blog?.text_editor}
              path={`/blog/${blog?.slug}`}
              alt={blog?.alt}
            />
          ))}
        </div>
        {/* Desktop Filter Bar */}
        <div className="hidden md:block md:col-span-1">
          <FilterBar blogsData={blogs} />
        </div>

        {/* Mobile Filter Bar Overlay */}
        <AnimatePresence>
          {isMobileFilterOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden fixed inset-0 bg-black/50 bg-opacity-50 z-40"
                onClick={() => setIsMobileFilterOpen(false)}
              />

              {/* Mobile Filter Sidebar */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                  type: "tween",
                  duration: 0.3,
                  ease: "easeInOut",
                }}
                className="md:hidden fixed left-0 top-0 h-full w-4/5 max-w-sm bg-white border-r border-[#93939363] z-50 overflow-y-auto"
              >
                {/* Close Button */}
                <div className="flex justify-end p-4 border-b border-[#93939363]">
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="text-gray-500 hover:text-black transition-colors"
                  >
                    <FiX size={24} />
                  </button>
                </div>

                {/* Filter Content */}
                <div className="p-4">
                  <FilterBar
                    blogsData={blogs}
                    onFilterSelect={() => setIsMobileFilterOpen(false)}
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
