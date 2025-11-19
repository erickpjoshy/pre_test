"use client";
import { useRouter } from "next/navigation";
import { PiArrowRight } from "react-icons/pi";

interface BlogCardProps {
  image: string;
  title: string;
  author: string;
  author_slug: string;
  author_id?: string;
  date: string;
  description: string;
  path: string;
  alt: string;
  author_image?: string;
}

const BlogCard = ({
  image,
  title,
  author,
  author_slug,
  date,
  description,
  path,
  alt,
  author_image,
}: BlogCardProps) => {
  const router = useRouter();
  return (
    <div className="flex flex-col space-y-4 rounded-2xl">
      <img
        onClick={event => {
          event.stopPropagation();
          router.push(path);
        }}
        src={image}
        alt={alt}
        className="w-full h-[14rem] md:h-[24rem] object-cover rounded-2xl cursor-pointer"
      />

      <div className="flex flex-col gap-2 mt-2">
        <p
          onClick={(event) => {
            event.stopPropagation();
            router.push(path);
          }}
          className="text-black font-semibold font-sans text-lg md:text-2xl cursor-pointer line-clamp-2"
        >
          {title}
        </p>
        <div className="flex items-center">
          {/* <img
            src={author_image}
            alt={author}
            className="w-8 h-8 rounded-full mr-2 object-cover"
          /> */}
          <p
            onClick={() => router.push(`/blogs/author/${author_slug}`)}
            className="text-sm text-black cursor-pointer"
          >
            {author}
          </p>
          <p className="mx-2 text-primary ">•</p>

          <p className="text-sm text-gray-500">{date}</p>
        </div>

        <div
          className="text-[#595959] line-clamp-2 text-sm md:text-base"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
      <button
        onClick={() => router.push(path)}
        className="self-start px-4 md:px-5 py-2 md:py-3 bg-white border border-black rounded-full flex items-center space-x-2 hover:bg-black hover:text-white cursor-pointer"
      >
        <span className="text-sm font-sans font-medium">Continue Reading</span>
        <PiArrowRight size={20} />
      </button>
    </div>
  );
};

export default BlogCard;
