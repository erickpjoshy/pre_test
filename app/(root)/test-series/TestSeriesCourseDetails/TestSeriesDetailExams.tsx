import { CalenderIconMob, LockIcon } from "@/public/assets/SvgIcons";
import { AiOutlineClockCircle } from "react-icons/ai";

interface Exam {
  id: number;
  name: string;
  thumbail_image: string;
  start_date: string;
  start_time: string;
  total_questions: number;
  average_time: string;
}

interface TestSeriesDetailExamsProps {
  exams: Exam[];
}

export default function TestSeriesDetailExams({
  exams,
}: TestSeriesDetailExamsProps) {
  return (
    <div className="w-full flex flex-col items-center justify-between gap-4 p-4 rounded-xl shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)]">
      {exams.length > 0 ? (
        exams.map((exam) => (
          <div
            key={exam.id}
            className="w-full flex items-center justify-between gap-4 p-4 rounded-xl shadow-[0px_0px_15px_-1px_rgba(0,_0,_0,_0.1)]"
          >
            <div className="flex items-center gap-4 opacity-75">
              <div className="w-10 h-10">
                <img
                  src={exam.thumbail_image}
                  alt={exam.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1.5 opacity-75">
                <p className="text-xs md:text-base">{exam.name}</p>
                <div className="flex items-center gap-1">
                  <CalenderIconMob />
                  <p className="text-[10px] md:text-xs text-gray-400">
                    Starts on {exam.start_date} at {exam.start_time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-[10px] md:text-xs text-gray-400">
                    <p>{exam.total_questions} Questions</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <AiOutlineClockCircle className="text-gray-400 w-3 md:w-3.5" />
                    <p className="text-[10px] md:text-xs text-gray-400">
                      {exam.average_time}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-opal_20 p-2 rounded-full w-8 md:w-10 h-8 md:h-10 flex items-center justify-center opacity-75">
              <LockIcon />
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-400">No exams available.</p>
      )}
    </div>
  );
}
