"use client";

import SparkleButton from "@/components/shared/SparkleButton";
import ProductSlider from "./ProductSlider";

export default function ProductSliderContainer() {
  return (
    <section className="learning-awaits mt-16">
      <div className=" container mx-auto">
        <div className="flex items-center flex-col">
          <SparkleButton text="Read To Succeed" border={false} />
          <p className="text-2xl sm:text-4xl font-medium mt-6 text-center">
            Your Learning Companion Awaits
          </p>
          <p className="text-sm text-[#595959] font-normal mt-2 text-center">
            Browse our curated collection of books to enhance your knowledge and
            skills.
          </p>
        </div>
        <ProductSlider />
      </div>
    </section>
  );
}
