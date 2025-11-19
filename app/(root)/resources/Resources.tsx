"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import SquareCard from "@/components/shared/SquareCard";
import { useRouter } from "next/navigation";

export default function Resources() {
  const router = useRouter();
  const resourcesList = [
    {
      id: 1,
      title: "UPSC",
      Icon: "/assets/resources/icon1.webp",
      path: "/resources/upsc",
    },
    {
      id: 2,
      title: "PSC",
      Icon: "/assets/resources/icon2.webp",
      path: "/resources/psc",
    },
    {
      id: 3,
      title: "Infographics",
      Icon: "/assets/resources/icon3.webp",
      path: "/resources/infographics",
    },
    {
      id: 4,
      title: "PDF",
      Icon: "/assets/resources/icon4.webp",
      path: "/resources/pdfs",
    },
    {
      id: 5,
      title: "Study Through Maps",
      Icon: "/assets/resources/icon5.webp",
      path: "/resources/study-through-maps",
    },
    {
      id: 6,
      title: "Current Affairs Maps",
      Icon: "/assets/resources/icon6.webp",
      path: "/resources/current-affairs-maps",
    },
    {
      id: 7,
      title: "Study Materials",
      Icon: "/assets/resources/icon7.webp",
      path: "/resources/study-materials",
    },
  ];
  return (
    <div>
      <div className="container mx-auto">
        <p className="text-4xl font-medium mb-4">Resources</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Resources", path: `/resources/` },
          ]}
        />
        <div className="flex mt-14 gap-6 flex-wrap mb-40">
          {resourcesList?.map((resource: any, index: number) => (
            <SquareCard
              key={index}
              Icon={resource?.Icon}
              title={resource?.title}
              isSelected={false}
              onClick={() => {
                router.push(resource.path);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
