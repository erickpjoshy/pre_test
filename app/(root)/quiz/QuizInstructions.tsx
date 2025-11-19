import { PiArrowRightBold } from "react-icons/pi";

interface InstuctionsProps {
  instructions: string;
  start_date: string;
  start_time: string;
  average_time: string;
  total_questions: number;
  total_marks: number;
}

interface QuizInstructionsProps {
  onGetStarted: () => void;
  instructionData: InstuctionsProps;
}

function formatTime(timeString: string): React.ReactNode {
  const [hours, minutes, seconds] = timeString.split(":").map(Number);

  return (
    <>
      {hours > 0 && (
        <span className="text-2xl md:text-4xl  font-semibold">
          {hours}
          <span className="text-sm font-semibold">hr </span>
        </span>
      )}
      {minutes > 0 && (
        <span className="text-2xl md:text-4xl font-semibold">
          {minutes}
          <span className="text-sm font-semibold">min </span>
        </span>
      )}
      {seconds > 0 && (
        <span className="text-2xl md:text-4xl font-semibold">
          {seconds}
          <span className="text-sm font-semibold">sec</span>
        </span>
      )}
    </>
  );
}

export default function QuizInstructions({
  onGetStarted,
  instructionData,
}: QuizInstructionsProps) {
  console.log(instructionData, "instructionData");

  return (
    <div>
      <div className="py-10 md:py-20">
        <div className="flex gap-4 items-center justify-start">
          <div className="bg-[#E5FFBA] rounded-lg p-4 flex flex-col items-center justify-center w-fit min-w-24">
            <p className="font-semibold text-2xl md:text-4xl">
              {instructionData.total_questions}
            </p>
            <p className="text-sm">Questions</p>
          </div>
          <div className="bg-[#D7DDFF] rounded-lg p-4 flex flex-col items-center justify-center  w-fit min-w-24 min-h-24">
            <p className="font-semibold text-2xl md:text-4xl">
              {formatTime(instructionData.average_time)}
            </p>
            <p className="text-sm">Time</p>
          </div>

          <div className="bg-[#C8FFD6] rounded-lg p-4 flex flex-col items-center justify-center w-fit min-w-24">
            <p className="font-semibold text-2xl md:text-4xl">
              {instructionData.total_marks}
            </p>
            <p className="text-sm">Marks</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <p className="font-semibold text-2xl md:text-4xl">Instructions</p>
          <div
            className="flex flex-col gap-4 text-sm md:text-base text-editor"
            dangerouslySetInnerHTML={{ __html: instructionData.instructions }}
          />
        </div>
        <button
          onClick={onGetStarted}
          className="w-fit bg-primary text-white text-sm py-3 px-5 rounded-xl flex items-center gap-2 mt-8 md:mt-10 hover:shadow-lg hover:bg-primary/90 cursor-pointer transition duration-300 ease-in-out"
        >
          Get Started <PiArrowRightBold className="text-lg" />
        </button>
      </div>
      <div className="w-full border border-b"></div>
    </div>
  );
}
