import icon2 from "@/public/assets/resources/icon2.webp";
import icon1 from "@/public/assets/resources/icon1.webp";
import icon3 from "@/public/assets/resources/icon3.webp";
import icon4 from "@/public/assets/resources/icon4.webp";
import icon5 from "@/public/assets/resources/icon5.webp";
import icon6 from "@/public/assets/resources/icon6.webp";
import icon7 from "@/public/assets/resources/icon7.webp";
import { useRouter } from "next/navigation";

export default function ResoursesHoverCard() {
  const router = useRouter();

  const resourcesList = [
    {
      id: 1,
      title: "UPSC",
      Icon: icon1,
      path: "/resources/upsc",
    },
    {
      id: 2,
      title: "PSC",
      Icon: icon2,
      path: "/resources/psc",
    },
    {
      id: 3,
      title: "Infographics",
      Icon: icon3,
      path: "/resources/infographics",
    },
    {
      id: 4,
      title: "PDF",
      Icon: icon4,
      path: "/resources/pdfs",
    },
    {
      id: 5,
      title: "Study Through Maps",
      Icon: icon5,
      path: "/resources/study-through-maps",
    },
    {
      id: 6,
      title: "Current Affairs Maps",
      Icon: icon6,
      path: "/resources/current-affairs-maps",
    },
    {
      id: 7,
      title: "Study Materials",
      Icon: icon7,
      path: "/resources/study-materials",
    },
  ];
  return (
    <div className="bg-white rounded-lg p-3 shadow-lg flex flex-col gap-4">
      {resourcesList?.map((item, index) => (
        <div
          key={index}
          onClick={() => {
            router.push(item.path);
          }}
          className="flex gap-2 items-center cursor-pointer hover:bg-opal rounded-lg py-2 px-4 transition-all duration-300 ease-in-out"
        >
          <div className="h-6 w-6">
            <img
              src={item.Icon.src}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-center text-sm text-[#595959]">{item.title}</p>
        </div>
      ))}
    </div>
  );
}
