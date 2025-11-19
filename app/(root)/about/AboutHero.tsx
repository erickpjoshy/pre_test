"use client";
import SparkleButton from "@/components/shared/SparkleButton";
import StudentsCountPill from "@/components/shared/StudentsCountPill";
import { useRouter } from "next/navigation";
import { RiCheckFill } from "react-icons/ri";

const checkedItemslist = [
  "Interactive Learning Tools",
  "Personalized Study Plans",
  "Expert Guidance Access",
  "Comprehensive Exam Prep",
];

const CheckedItems = ({ item }: { item: string }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-7 h-7 rounded-md bg-opal_20 flex items-center justify-center text-primary">
        <RiCheckFill />
      </div>
      <p className="font-semibold text-sm">{item}</p>
    </div>
  );
};

const AboutHero = () => {
  const studentsData = [
    {
      id: "1",
      imageUrl: "/assets/home/students/s1.webp",
      altText: "Student 1",
      fallbackText: "A",
    },
    {
      id: "2",
      imageUrl: "/assets/home/students/s2.webp",
      altText: "Student 2",
      fallbackText: "B",
    },
    {
      id: "3",
      imageUrl: "/assets/home/students/s3.webp",
      altText: "Student 3",
      fallbackText: "C",
    },
  ];

  const router = useRouter();

  return (
    <div className="container mx-auto md:py-20 w-full grid grid-cols-1 md:grid-cols-7 gap-x-0 md:gap-x-16 gap-y-8 md:gap-y-16">
      <div className=" col-span-3 relative order-2 md:order-1">
        <div className="w-full md:w-auto h-[25rem] md:h-[24rem] rounded-2xl md:rounded-3xl  overflow-hidden">
          <img
            src="/assets/about/graduate_boy.webp"
            alt="Graduate Student"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-5 left-4">
          <StudentsCountPill students={studentsData} studentCount="4K" />
        </div>
      </div>
      <div className="col-span-4 flex flex-col justify-between order-1 md:order-2">
        <div className="space-y-6">
          <SparkleButton text="Top Courses" border={false} />
          <p className="text-4xl font-medium">
            Empowering Your Knowledge Journey
          </p>
          <h1 className="text-gray-600 text-sm leading-7">
            With a focus on accessibility and innovation, we offer interactive
            courses, engaging quizzes, and comprehensive study materials to help
            you build confidence and achieve your goals. Dive into a world of
            possibilities, connect with like-minded learners, and turn
            challenges into opportunities for growth.
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 md:gap-y-6 mt-8 md:mt-4">
          {checkedItemslist.map((item, index) => (
            <CheckedItems key={index} item={item} />
          ))}
        </div>
        <button
          onClick={() => {
            router.push("/contact");
          }}
          className="bg-primary text-white text-sm py-2 px-6 rounded-xl mt-8 md:mt-6 w-fit"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default AboutHero;
