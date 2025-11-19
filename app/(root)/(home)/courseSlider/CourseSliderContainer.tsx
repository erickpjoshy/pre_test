import SparkleButton from "@/components/shared/SparkleButton";
import CourseSlider from "./CourseSlider";

export default function CourseSliderContainer() {
  return (
    <section className="discover-learning bg-opal mt-4  md:mt-16 py-10 sm:py-20">
      <div className=" container mx-auto">
        <div className="flex items-center flex-col">
          <SparkleButton text="Top Courses" border={false} />
          <p className="text-2xl sm:text-4xl font-medium mt-6 text-center">
            Explore Our World's Best Courses
          </p>
          <p className="text-sm text-[#595959] font-normal mt-2 text-center">
            When known printer took a galley of type scrambl edmake
          </p>
        </div>
        <CourseSlider />
      </div>
    </section>
  );
}
