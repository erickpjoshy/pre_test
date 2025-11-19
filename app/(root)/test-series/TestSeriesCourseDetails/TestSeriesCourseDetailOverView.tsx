import { StarIcon } from "@/public/assets/SvgIcons";

interface CourseDetailOverViewProps {
  about?: string;
  instructions?: string[] | { content: string }[];
}

export default function TestSeriesCourseDetailOverView({
  about,
  instructions,
}: CourseDetailOverViewProps) {
  return (
    <div
      className="rounded-3xl bg-white p-6"
      style={{
        boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
      }}
    >
      {/* About Course Section */}
      <p className="text-xl font-semibold">About Course</p>
      <p
        className="text-[#595959] text-sm mt-4 leading-6 text-editor"
        dangerouslySetInnerHTML={{
          __html: about || "No description available.",
        }}
      />

      {/* What You'll Learn Section */}
      <p className="text-xl font-semibold mt-4">
        What you'll learn from this course?
      </p>
      <div className="mt-4 flex flex-col gap-3 text-[#595959]">
        {instructions && instructions.length > 0 ? (
          instructions.map((instruction, index) => (
            <div className="flex gap-4 items-center" key={index}>
              <div className="w-fit">
                <StarIcon />
              </div>
              <p className="text-sm leading-6">
                {typeof instruction === "string"
                  ? instruction
                  : instruction.content}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm leading-6">No instructions available.</p>
        )}
      </div>
    </div>
  );
}
