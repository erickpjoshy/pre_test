'use client';
import { useRouter } from 'next/navigation';
import { SlCalender } from 'react-icons/sl';

export default function BlogDetails({ blogData }: { blogData: any }) {
  const router = useRouter();

  if (!blogData) {
    return <p>No blog details found.</p>;
  }

  const date =
    typeof blogData?.date === 'object'
      ? blogData?.date.date_value
      : blogData.date;

  return (
    <div className="container mx-auto">
      <div className="w-full h-[14rem] md:h-[28.5rem] rounded-xl overflow-hidden">
        <img
          src={blogData.image_big}
          alt={blogData.title}
          className="h-full w-full object-cover"
          loading="lazy" // Added for better performance
        />
      </div>
      <div className=" mt-8 mb-10 md:mt-10 md:mb-20">
        <p className="text-[#262626] font-semibold font-sans text-xl md:text-3xl mt-6">
          {blogData.title}
        </p>
        <div className="flex items-center mb-4 mt-4">
          <p className="text-sm text-gray-500 ">
            <span
              onClick={() =>
                router.push(`/blogs/author/${blogData?.author_slug}`)
              }
              className="text-black cursor-pointer hover:underline"
            >
              {blogData?.author_name}
            </span>
          </p>

          <p className="mx-2 text-primary">•</p>

          <p className="text-sm text-gray-500">{date}</p>
        </div>
        <div
          className="texteditor text-[#595959] mb-3 leading-8"
          dangerouslySetInnerHTML={{ __html: blogData?.text_editor }}
        />
      </div>
    </div>
  );
}
