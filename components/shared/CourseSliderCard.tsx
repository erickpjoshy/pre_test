import { IoIosStar } from "react-icons/io";
import { CalenderIcon, CalenderIconMob } from "@/public/assets/SvgIcons";
import { MdOutlineTranslate } from "react-icons/md";
import { useRouter } from "next/navigation";

// Define the interface for the item prop
interface Course {
  thumbnail_image: string;
  name: string;
  main_category_name: string;
  average_rating: number;
  start_date: string;
  end_date: string;
  language: { id: number; name: string }[];
  sale_price: number;
  mrp: number;
  free_course: boolean;
}

// Define the props for the CourseSliderCard component
interface CourseSliderCardProps {
  item: Course;
  detailPath: string; // Corrected prop name
}

const CourseSliderCard: React.FC<CourseSliderCardProps> = ({
  item,
  detailPath,
}) => {
  const router = useRouter();

  return (
    <div
      className="flex flex-col product-card overflow-hidden bg-white rounded-2xl p-4 shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)] hover:shadow-[0px_0px_22px_3px_rgba(0,_0,_0,_0.1)] transition-all duration-300 ease-in-out
"
    >
      <div
        className="swiper-img-container overflow-hidden w-full cursor-pointer rounded-xl h-28 sm:h-36"
        onClick={() => router.push(detailPath)}
      >
        <img
          src={item.thumbnail_image}
          alt={item.name}
          className="overflow-hidden w-full h-full object-cover"
        />
      </div>
      <div className="mt-2 md:mt-4 flex flex-col">
        <div className="min-h-12 flex items-center">
          <p
            className="sm:text-base text-sm  font-semibold cursor-pointer  line-clamp-2 text-ellipsis"
            onClick={() => router.push(detailPath)}
          >
            {item.name}
          </p>
        </div>
        <div className="flex justify-between flex-wrap">
          <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal">
            {item.main_category_name}
          </div>
          <div className="flex flex-wrap gap-1 items-center">
            <IoIosStar className="text-[#FFD738]" />
            <p className="text-[#00000066] text-xs md:text-base">
              ({item.average_rating} Reviews)
            </p>
          </div>
        </div>
        <div className="py-3 md:py-4 flex items-center gap-1 text-[12px] md:text-[13px]">
          <div className="hidden md:block">
            <CalenderIcon />
          </div>
          <div className="block md:hidden">
            <CalenderIconMob />
          </div>
          <div className="text-[#00000099]">
            {item.start_date} to {item.end_date}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {item.language?.map((lang) => (
            <div
              className="rounded-full px-4 py-1 text-[#99005E] bg-[#99005e1a] text-[10px] md:text-xs font-normal flex gap-2 items-center"
              key={lang.id}
            >
              <MdOutlineTranslate />
              {lang.name}
            </div>
          ))}
        </div>
        <div className="flex mt-5 justify-between mb-2 items-center">
          <button
            className="bg-primary text-white px-4 md:px-8 py-2 text-sm font-semibold rounded-xl hover:bg-primary/90 hover:shadow-lg"
            aria-label={`Book ${item.name}`}
            onClick={() => router.push(detailPath)}
          >
            {item?.free_course ? "Free" : "Buy Now"}
          </button>
          {!item?.free_course && (
            <div className="flex gap-1 items-center">
              <p className="text-primary font-semibold text-base">
                ₹{item.sale_price}
              </p>
              {item?.mrp !== item?.sale_price && (
                <p className="text-sm text-[#00000066] line-through">
                  ₹{item?.mrp}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseSliderCard;
