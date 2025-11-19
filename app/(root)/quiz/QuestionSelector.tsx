import { QuestionStatus, useQuizStore } from "@/stores/useQuizStore";
import { GoStarFill } from "react-icons/go";

interface StatusCardProps {
  count: number;
  label: string;
  variant: "primary" | "active" | "default";
  isMarked?: boolean;
}

interface QuestionButtonProps {
  number: number;
  status: QuestionStatus;
  isMarked?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

const StatusCard = ({ count, label, variant, isMarked }: StatusCardProps) => {
  const getStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-primary text-white";
      case "active":
        return "bg-white text-primary border-2 border-primary";
      default:
        return "bg-white text-gray-400 border-2 border-gray-300";
    }
  };

  return (
    <div
      className={`${getStyles()} flex-1 md:min-w-[80px] min-h-[80px] font-semibold rounded-xl flex flex-col items-center justify-center p-3 sm:p-3 md:p-4 relative`}
    >
      {isMarked && (
        <GoStarFill className="absolute w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 -top-2.5 sm:-top-3 right-1/2 translate-x-1/2 text-yellow-400" />
      )}
      <p className="text-sm sm:text-base md:text-lg">
        {String(count).padStart(2, "0")}
      </p>
      <div className="text-[10px] sm:text-xs md:text-xs text-center">
        {label === "Unanswered" ? (
          <>
            <span className="block whitespace-nowrap">Un-ans.</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </div>
    </div>
  );
};

const QuestionButton = ({
  number,
  status,
  isMarked,
  isActive,
  onClick,
}: QuestionButtonProps) => {
  const getStyles = () => {
    if (isActive) {
      return "bg-primary/20 text-primary border-2 border-primary";
    }
    switch (status) {
      case "answered":
        return "bg-primary text-white";
      case "unanswered":
        return "bg-white text-primary border-2 border-primary";
      default:
        return "bg-white text-gray-400 border-2 border-gray-300";
    }
  };

  return (
    <button
      className={`${getStyles()} w-12 h-12 font-semibold rounded-lg flex items-center justify-center relative`}
      onClick={onClick}
    >
      {isMarked && (
        <GoStarFill className="absolute w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 -top-2 sm:-top-2.5 right-1/2 translate-x-1/2 text-yellow-400" />
      )}
      <p className="text-xs sm:text-sm md:text-base">
        {String(number).padStart(2, "0")}
      </p>
    </button>
  );
};

export function QuestionSelector({ onSubmitAll }: any) {
  const { sections, currentQuestionIndex, stats, jumpToQuestion } =
    useQuizStore();

  const statistics = stats();

  const handleFinishQuiz = () => {
    onSubmitAll();
  };

  return (
    <div className="px-4 py-0 sm:px-4 sm:py-4 flex flex-col gap-3 sm:gap-4 h-full">
      <p className="text-base sm:text-lg font-semibold">Review Answer</p>

      <div className="flex gap-2 sm:gap-3 md:gap-4">
        <StatusCard
          count={statistics.answered}
          label="Answered"
          variant="primary"
        />
        <StatusCard
          count={statistics.unanswered}
          label="Unanswered"
          variant="active"
        />
        <StatusCard
          count={statistics.unseen}
          label="Unseen"
          variant="default"
        />
        <StatusCard
          count={statistics.marked}
          label="Marked"
          variant="default"
          isMarked
        />
      </div>

      <div className="border border-b mt-2 sm:mt-3 md:mt-4"></div>

      <div className="flex flex-col gap-3 sm:gap-4 h-[29dvh] overflow-y-auto">
        {sections.map((section, index) => (
          <div key={index} className="flex flex-col gap-2 sm:gap-3">
            <p className="text-sm sm:text-base">{section.title}</p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(45px,1fr))] gap-x-2.5 gap-y-3">
              {section.questions.map((question, qIndex) => (
                <QuestionButton
                  key={question.id}
                  number={qIndex + 1}
                  status={question.status}
                  isMarked={question.isMarked}
                  isActive={currentQuestionIndex === qIndex}
                  onClick={() => jumpToQuestion(qIndex)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={handleFinishQuiz}
        className="bg-primary text-white text-center py-3 px-20 rounded-xl text-sm font-semibold cursor-pointer"
      >
        Finish Quiz
      </button>
    </div>
  );
}
