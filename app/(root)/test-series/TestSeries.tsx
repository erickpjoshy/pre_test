import BreadCrumb from "@/components/shared/BreadCrumb";
import SparkleButton from "@/components/shared/SparkleButton";
import TestSeriesCategoryTab from "./TestSeriesCategoryTab";

export default function TestSeries() {
  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4 mt-10">Test Series</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Test Series", path: "/test-series" },
          ]}
        />
      </div>
      <div className="flex flex-col pt-8 md:pt-10">
        <SparkleButton text="Learn Your Way" border={true} />
        <p className="text-2xl md:text-4xl font-medium mt-6">
          Select Your Test Series for Success
        </p>
        <p className="text-sm md:text-base text-gray-500 font-normal mt-2 md:max-w-md">
          Select your Test Series for UPSC, Kerala PSC, or Civil Services
          preparation.
        </p>
      </div>
      <div className="mb-16">
        <TestSeriesCategoryTab />
      </div>
    </div>
  );
}
