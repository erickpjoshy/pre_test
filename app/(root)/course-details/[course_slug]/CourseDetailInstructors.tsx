import { FaceBookIcon, LinkedInIcon, YTIcon } from "@/public/assets/SvgIcons";
import { IoIosStar } from "react-icons/io";

interface Instructor {
  profile_picture: string;
  name: string;
  subjects: string[];
  average_rating: number;
  description: string;
  facebook?: string;
  linkedin?: string;
  youtube?: string;
}

export default function CourseDetailInstructors({
  instructors,
}: {
  instructors?: Instructor[];
}) {
  if (!instructors) return null;

  return (
    <div>
      {instructors?.length <= 0 ? (
        <p className="text-center mt-6">No Instructors Found</p>
      ) : (
        instructors.map((instructor: Instructor, index: number) => (
          <div
            key={index}
            className="flex gap-4 mt-4 rounded-3xl p-4"
            style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
          >
            <div className="w-fit">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden">
                <img
                  src={instructor.profile_picture}
                  alt={instructor.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-xl font-semibold">{instructor.name}</p>
              <div className="flex my-1 gap-2 flex-wrap">
                {instructor.subjects.map(
                  (subject: string, subjectIndex: number) => (
                    <p key={subjectIndex} className="text-primary text-sm">
                      {subject}
                    </p>
                  )
                )}
              </div>
              <div className="flex gap-1 items-center text-sm text-[#00000066]">
                <IoIosStar className="text-[#FFD738]" />{" "}
                <p>{`(${instructor.average_rating} Rating)`}</p>
              </div>
              <p className="text-[#595959] text-sm mt-2">
                {instructor.description}
              </p>
              <div className="mt-2 flex gap-2">
                {instructor.facebook && (
                  <div
                    className="border-[1px] hover:border-primary/80 transition-all duration-300 ease-in-out rounded-full p-2 flex items-center justify-center cursor-pointer"
                    onClick={() => window.open(instructor.facebook, "_blank")}
                  >
                    <FaceBookIcon />
                  </div>
                )}
                {instructor.linkedin && (
                  <div
                    className="border-[1px] hover:border-primary/80 transition-all duration-300 ease-in-out rounded-full p-2 flex items-center justify-center cursor-pointer"
                    onClick={() => window.open(instructor.linkedin, "_blank")}
                  >
                    <LinkedInIcon />
                  </div>
                )}
                {instructor.youtube && (
                  <div
                    className="border-[1px] hover:border-primary/80 transition-all duration-300 ease-in-out rounded-full p-2 flex items-center justify-center cursor-pointer"
                    onClick={() => window.open(instructor.youtube, "_blank")}
                  >
                    <YTIcon />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
