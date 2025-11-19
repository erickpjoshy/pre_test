import { IoIosStar } from "react-icons/io";
import { CalenderIcon } from "@/public/assets/SvgIcons";
import { MdOutlineTranslate } from "react-icons/md";
import { useRouter } from "next/navigation";

// Define the interface for the item prop
interface Course {
  thumbnail_image: string;
  name?: string;
  main_category_name?: string;
  average_rating?: number;
  start_date?: string;
  end_date?: string;
  language?: [{ name: string }];
  sale_price?: number;
  mrp?: number;
}

// Define the props for the CourseSliderCard component
interface CourseSliderCardProps {
  item: Course;
  detailPath: string; // Corrected prop name
}

const CoursePurchasedCard: React.FC<CourseSliderCardProps> = ({
  item,
  detailPath,
}) => {
  const router = useRouter();

  return (
    <div className="flex md:flex-row flex-col w-full md:w-fit product-card overflow-hidden bg-white rounded-3xl p-4 shadow-lg gap-4">
      <div
        className=" overflow-hidden cursor-pointer rounded-2xl w-full md:w-[58%] h-30 md:h-48"
        onClick={() => router.push(detailPath)}
      >
        <img
          src={item?.thumbnail_image}
          alt={item?.name}
          className="overflow-hidden w-full h-full object-cover"
        />
      </div>
      <div>
        <p
          className="text-lg md:text-xl mb-4 font-semibold cursor-pointer line-clamp-1 text-ellipsis"
          onClick={() => router.push(detailPath)}
        >
          {item.name}
        </p>
        <div className="flex justify-between flex-wrap">
          <div className="rounded-full px-4 py-1 bg-[#EFEFF2] text-xs font-normal">
            {item.main_category_name}
          </div>
          <div className="flex flex-wrap gap-1 items-center">
            <IoIosStar className="text-[#FFD738]" />
            <p className="text-[#00000066] text-xs">
              ({item.average_rating} Reviews)
            </p>
          </div>
        </div>
        <div className="py-4 flex items-start gap-1 text-[13px]">
          <CalenderIcon />
          <div className="text-[#00000099]">
            {item.start_date} to {item.end_date}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {item.language?.map((lang, index: number) => (
            <div
              className="rounded-full px-4 py-1 text-[#99005E] bg-[#99005e1a] text-xs font-normal flex gap-2 items-center"
              key={index}
            >
              <MdOutlineTranslate />
              {lang?.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePurchasedCard;
