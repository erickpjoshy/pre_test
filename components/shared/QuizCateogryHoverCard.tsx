'use client';

import { useRouter } from 'next/navigation';

export default function QuizCateogryHoverCard({ categoriesData }: any) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-lg p-3 shadow-lg flex flex-col gap-4">
      {categoriesData?.map((item: any, index: number) => (
        <div
          key={index}
          className="flex gap-2 items-center cursor-pointer hover:bg-opal rounded-lg py-2 px-4 transition-all duration-300 ease-in-out"
          onClick={() => {
            router.push(`/quiz-category/${item?.maincategory_slug}`);
          }}
        >
          <div className="h-6 w-6">
            <img
              src={item?.maincategory_web_image}
              alt={item?.maincategoryname}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-center text-sm text-[#595959]">
            {item?.maincategoryname}
          </p>
        </div>
      ))}
    </div>
  );
}
