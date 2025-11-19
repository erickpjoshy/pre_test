"use client";
import { FC } from "react";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { MdOutlineTimer } from "react-icons/md";
import { useCaQuizResult, useQuizResult } from "@/services/api";

type BreadCrumbPath = {
  name: string;
  path: string;
};

type QuizAnalytics = {
  mark_scored: number;
  total_marks: number;
  average_time_taken_per_question: string;
  time_taken: string;
  total_time: string;
};

type QuizQuestion = {
  id: number;
  question_text: string;
  score: number;
  time_taken: string;
};

interface QuizAnalyticsProps {
  caType: string;
  weeklyCaSlug: string;
}

function formatTime(timeString: string): React.ReactNode {
  if (!timeString || !timeString.includes(":")) {
    return <span>Invalid Time</span>;
  }

  const [hours, minutes, seconds] = timeString.split(":").map(Number);

  return (
    <>
      {hours > 0 && (
        <span className="text-2xl md:text-4xl font-semibold">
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

function formatTimeSmall(timeString: string): React.ReactNode {
  if (!timeString || !timeString.includes(":")) {
    return <span>Invalid Time</span>;
  }

  const [hours, minutes, seconds] = timeString.split(":").map(Number);

  return (
    <>
      {hours > 0 && (
        <span className="text-sm font-semibold">
          {hours}
          <span className="text-xs font-semibold">hr </span>
        </span>
      )}
      {minutes > 0 && (
        <span className="text-sm font-semibold">
          {minutes}
          <span className="text-xs font-semibold">min </span>
        </span>
      )}
      {seconds > 0 && (
        <span className="text-sm font-semibold">
          {seconds}
          <span className="text-xs font-semibold">sec</span>
        </span>
      )}
    </>
  );
}

const QuizStats: FC<{ analytics: QuizAnalytics }> = ({ analytics }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 mt-6 gap-4">
    <div className="col-span-1 border rounded-xl p-4 flex flex-col items-start justify-center gap-6">
      <div className="overflow-hidden w-10 h-10">
        <img
          src="/assets/quiz/checked.webp"
          alt="Marks"
          className="w-full h-full"
        />
      </div>
      <div className="flex flex-col">
        <p className="text-4xl font-semibold tracking-wider">
          {analytics.mark_scored}
          <span className="text-gray-400 font-normal text-base">
            /{analytics.total_marks}
          </span>
        </p>
        <p className="text-base">Marks Scored</p>
      </div>
    </div>
    <div className="col-span-1 border rounded-xl p-4 flex flex-col items-start justify-center gap-6">
      <div className="overflow-hidden w-9 h-10">
        <img
          src="/assets/quiz/timer.webp"
          alt="Timer"
          className="w-full h-full"
        />
      </div>
      <div className="flex flex-col">
        <p className="text-4xl font-semibold tracking-wider">
          {formatTime(analytics.average_time_taken_per_question)}
        </p>
        <p className="text-base">Per Question</p>
      </div>
    </div>
    <div className="col-span-2 border rounded-xl p-4 flex flex-col items-start justify-center gap-6">
      <div className="overflow-hidden w-9 h-10">
        <img
          src="/assets/quiz/hourglass.webp"
          alt="Total Time"
          className="w-full h-full"
        />
      </div>
      <div className="flex flex-col">
        <p className="text-4xl font-semibold tracking-wider">
          {formatTime(analytics.time_taken)}
          <span className="text-gray-400 font-normal text-base">
            /{formatTime(analytics.total_time)}
          </span>
        </p>
        <p className="text-base">Total Time</p>
      </div>
    </div>
  </div>
);

const QuestionList: FC<{ questions: QuizQuestion[] }> = ({ questions }) => (
  <ol className="flex flex-col gap-4 mt-14">
    {questions.map((question, index: number) => (
      <li
        key={question.id}
        className="flex gap-2 border p-4 rounded-xl overflow-hidden"
      >
        <p className="font-normal">{index + 1}.</p>
        <div className="flex flex-col gap-4">
          <p
            className="font-normal"
            dangerouslySetInnerHTML={{ __html: question.question_text }}
          />

          <div className="flex items-center gap-2 text-xs md:text-sm">
            <p
              className={`font-semibold ${
                question.score < 0 ? "text-red-500" : "text-primary"
              }`}
            >
              {question.score} Marks
            </p>

            {question.time_taken !== "00:00:00" ? (
              <>
                <div className="bg-gray-400 rounded-full w-1.5 h-1.5" />
                <div className="flex items-center gap-1 text-green-500">
                  <MdOutlineTimer className="w-3 h-3" />
                  <p>
                    Time used:{" "}
                    <span className="font-semibold">
                      {formatTimeSmall(question.time_taken)}
                    </span>
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-gray-400 rounded-full w-1.5 h-1.5" />
                <div className="flex items-center gap-1 text-gray-400 font-semibold">
                  <p>Unseen</p>
                </div>
              </>
            )}
          </div>
        </div>
      </li>
    ))}
  </ol>
);

const CaQuizAnalytics: React.FC<QuizAnalyticsProps> = ({
  caType,
  weeklyCaSlug,
}) => {
  const { data: resultData } = useCaQuizResult(caType, weeklyCaSlug);

  const breadcrumbPaths: BreadCrumbPath[] = [
    { name: "Home", path: "/" },
    { name: "Daily Quiz", path: "/quiz-category" },
    { name: "Analytics", path: "/quiz/analytics" },
  ];

  // Default values to avoid runtime errors
  const defaultAnalytics: QuizAnalytics = {
    mark_scored: 0,
    total_marks: 0,
    average_time_taken_per_question: "00:00:00",
    time_taken: "00:00:00",
    total_time: "00:00:00",
  };

  const defaultQuestions: QuizQuestion[] = [];

  return (
    <div className="container mx-auto px-4 py-6">
      <BreadCrumb path={breadcrumbPaths} />
      <div className="flex flex-col mt-8 mb-10">
        <p className="text-3xl font-semibold mb-4">Analytics</p>
        <QuizStats analytics={resultData?.exam_data || defaultAnalytics} />
        <QuestionList questions={resultData?.answer_data || defaultQuestions} />
      </div>
    </div>
  );
};

export default CaQuizAnalytics;
