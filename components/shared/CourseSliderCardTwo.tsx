import { IoIosStar } from "react-icons/io";
import { CalenderIcon, CalenderIconMob } from "@/public/assets/SvgIcons";
import { MdOutlineTranslate } from "react-icons/md";
import { useRouter } from "next/navigation";

// Define the interface for the item prop
interface Course {
  image: string;
  title: string;
  price: number;
  category: string;
  location: string;
  langauges: string[];
  review: number;
  offerprice: number;
  from: string;
  to: string;
  start_date: string;
  end_date: string;
  main_category_name: string;
  free_course: boolean;
}

// Define the props for the CourseSliderCard component
interface CourseSliderCardProps {
  item: Course;
  deatilpath: string; // Add path prop
}

const CourseSliderCardTwo: React.FC<CourseSliderCardProps> = ({
  item,
  deatilpath,
}) => {
  const router = useRouter();

  return (
    <div
      className="flex flex-col product-card overflow-hidden bg-white rounded-2xl p-2  md:p-4 shadow-lg "
      //   style={{ boxShadow: '0px 4px 25px 0px rgba(0, 0, 0, 0.15)' }}
    >
      <div
        className="swiper-img-container overflow-hidden w-full cursor-pointer rounded-xl h-20 sm:h-36"
        onClick={() => {
          router.push(deatilpath);
        }}
      >
        <img
          src={item.image}
          alt={item.title}
          className="overflow-hidden w-full h-full object-cover"
        />
      </div>
      <div className="mt-2 md:mt-4 ">
        <p
          className="text-sm sm:text-base mb-2 md:mb-4 font-semibold cursor-pointer line-clamp-1 text-ellipsis override-cms"
          onClick={() => {
            router.push(deatilpath);
          }}
        >
          {item.title}
        </p>
        <div className="flex justify-between flex-wrap gap-2 md:gap-0 override-cms">
          <p className="rounded-full px-4 py-1 bg-[#EFEFF2] text-[10px] md:text-xs font-normal">
            {item.main_category_name}
          </p>
          <div className="flex flex-wrap gap-1 items-center">
            <IoIosStar className="text-[#FFD738]" />
            <p className="hidden md:block text-[#00000066] text-[10px] md:text-base">
              ({item.review} Reviews)
            </p>
            <p className="block md:hidden text-[#00000066] text-xs md:text-base">
              {item.review}
            </p>
          </div>
        </div>
        <div className="py-2 md:py-4 flex items-start md:items-center gap-1 text-[10px] md:text-[13px] ">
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
        <div className="flex gap-1 md:gap-2 flex-wrap">
          {item?.langauges?.map((lang, index) => (
            <div
              className="rounded-full px-2 md:px-2 py-1 text-[#99005E] bg-[#99005e1a] text-[9px] sm:text-xs font-normal flex gap-1 md:gap-2 items-center"
              key={index}
            >
              <MdOutlineTranslate />
              {lang}
            </div>
          ))}
        </div>
        <div className="flex mt-2 md:mt-5 justify-between md:mb-2 items-center override-cms">
          <button
            className="bg-primary text-white px-4 md:px-8 py-2 text-[10px] md:text-sm font-semibold rounded-lg md:rounded-xl"
            aria-label={`Book ${item.title}`}
            onClick={() => {
              router.push(deatilpath);
            }}
          >
            {item?.free_course ? "Free" : "Buy Now"}
          </button>
          {!item?.free_course && (
            <div className="flex gap-1 items-center">
              <p className="text-primary font-semibold text-xs md:text-base">
                ₹{item.offerprice}
              </p>
              {item?.price !== item?.offerprice && (
                <p className="text-[10px] md:text-sm text-[#00000066] line-through">
                  ₹{item.price}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseSliderCardTwo;
