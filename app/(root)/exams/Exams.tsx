import BreadCrumb from "@/components/shared/BreadCrumb";
import ExamsCategoryTab from "./ExamsCategoryTab";
import SparkleButton from "@/components/shared/SparkleButton";

export default function Exams() {
  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4 mt-10">Exams</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Exams", path: "/exams" },
          ]}
        />
      </div>
      <div className="flex flex-col pt-8 md:pt-10">
        <SparkleButton text="Learn Your Way" border={true} />
        <p className="text-2xl md:text-4xl font-medium mt-6">
          Choose Your Path to Success
        </p>
        <p className="text-sm md:text-base text-gray-500 font-normal mt-2 md:max-w-md">
          Select your exam category and access tailored resources for UPSC,
          Kerala PSC, or Civil Services preparation.
        </p>
      </div>
      <div className="mb-16">
        <ExamsCategoryTab />
      </div>
    </div>
  );
}
