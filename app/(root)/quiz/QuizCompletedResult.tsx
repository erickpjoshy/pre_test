'use client';
import { FC } from 'react';
import { MdOutlineTimer } from 'react-icons/md';
import BreadCrumb from '@/components/shared/BreadCrumb';
import QuizResultChart from '@/components/shared/QuizResultChart';
import { FaArrowRight } from 'react-icons/fa';
import { useQuizResult } from '@/services/api';
import { useRouter } from 'next/navigation';

// Internal Types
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

interface GraphData {
  label: string;
  value: number;
}

// Utility Functions
function formatTime(timeString: string): React.ReactNode {
  if (!timeString || !timeString.includes(':')) {
    return <span>Invalid Time</span>;
  }

  const [hours, minutes, seconds] = timeString.split(':').map(Number);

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
  if (!timeString || !timeString.includes(':')) {
    return <span>Invalid Time</span>;
  }

  const [hours, minutes, seconds] = timeString.split(':').map(Number);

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

// ---------Internal Components-------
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

const QuestionList: FC<{ questions: QuizQuestion[]; limit?: number }> = ({
  questions,
  limit,
}) => (
  <>
    <p className="text-xl font-semibold mt-10 md:mt-14 mb-6">Time Review</p>
    <ol className="flex flex-col gap-4">
      {questions.slice(0, limit ?? questions.length).map((question, index) => (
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
                  question.score < 0 ? 'text-red-500' : 'text-primary'
                }`}
              >
                {question.score} Marks
              </p>
              {question.time_taken !== '00:00:00' ? (
                <>
                  <div className="bg-gray-400 rounded-full w-1.5 h-1.5" />
                  <div className="flex items-center gap-1 text-green-500">
                    <MdOutlineTimer className="w-3 h-3" />
                    <p>
                      Time used:{' '}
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
  </>
);

const colorMapping: Record<string, string> = {
  'Correct answer': '#16A34A',
  'Wrong answer': '#DC2626',
  'Did not attend': '#D1D5DB',
};

const ResultOverview: FC<{ data: GraphData[] }> = ({ data }) => {
  const quizData = data.map(item => ({
    name: item.label,
    value: item.value,
    color: colorMapping[item.label] || '#000000', // Default color
  }));

  return (
    <div className="md:bg-opal_20 rounded-xl px-0 pt-6 md:px-6 md:pt-6 md:pb-6">
      <p className="text-lg font-semibold mb-4">Overview</p>
      <div className="grid grid-cols-2 items-center gap-2">
        <div className="w-[100%] md:w-[75%]">
          <QuizResultChart data={quizData} />
        </div>
        <div className="flex flex-col gap-2">
          {quizData.map(item => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <p className="text-sm">
                {item.name} ({item.value.toString().padStart(2, '0')})
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface QuizCompletedResultProps {
  quizSlug: string;
}

const QuizCompletedResult: FC<QuizCompletedResultProps> = ({ quizSlug }) => {
  const router = useRouter();
  const { data: resultData, error } = useQuizResult(quizSlug || '');

  const examSlug = resultData?.exam_data?.exam_slug;
  const mainCategorySlug = resultData?.exam_data?.main_category_slug;
  const quizCategorySlug = resultData?.exam_data?.sub_category_slug;

  const breadcrumbPaths: BreadCrumbPath[] = [
    { name: 'Home', path: '/' },
    { name: 'Daily Quiz', path: '/quiz-category' },
    {
      name: `${mainCategorySlug}`,
      path: `/quiz-category/${mainCategorySlug}`,
    },
    {
      name: `${quizCategorySlug}`,
      path: `/quiz-category/${mainCategorySlug}/${quizCategorySlug}`,
    },
    { name: quizSlug || '', path: `/quiz/${quizSlug}` },
  ];

  const handleViewLeaderboard = () => {
    router.push(`/quiz/leaderboard/${quizSlug}`);
  };

  const handleViewAnswerKey = () => {
    router.push(`/quiz/answer-key/${quizSlug}/${examSlug}`);
  };

  const handleViewAnalytics = () => {
    router.push(`/quiz/analytics/${quizSlug}`);
  };

  // if (error) {
  //   return <div>Error loading quiz result. Please try again later.</div>;
  // }

  if (!resultData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto md:mb-20">
      <BreadCrumb path={breadcrumbPaths} />

      <div className="grid grid-cols-1 md:grid-cols-2 mt-8 md:mt-10 items-center">
        <div className="flex flex-col gap-4 md:gap-8 p-6 items-center md:items-start text-center md:text-start">
          <div className="h-16 w-16 overflow-hidden">
            <img
              src={
                resultData.exam_data.mark_scored > 0
                  ? '/assets/quiz/smiley.webp' // Happy face for positive scores
                  : '/assets/quiz/sady.webp' // Sad face for 0 or negative scores
              }
              alt={resultData.exam_data.mark_scored > 0 ? 'Smiley' : 'Sad'}
              className="w-full h-full"
            />
          </div>
          <div className="flex flex-col gap-1 md:gap-4">
            {resultData.exam_data.mark_scored > 0 ? (
              <>
                <p className="text-lg md:text-3xl text-green-600 font-semibold">
                  Congratulations
                </p>
                <div className="flex flex-col gap-2">
                  <p className="text-lg font-semibold">
                    You've scored {resultData.exam_data.mark_scored}{' '}
                    {resultData.exam_data.mark_scored === 1 ? 'mark' : 'marks'}
                  </p>
                  <p className="text-base text-gray-400">
                    Amazing work! Keep it up for more daily challenges!
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="text-lg md:text-3xl text-red-600 font-semibold">
                  Better Luck Next Time
                </p>
                <div className="flex flex-col gap-2">
                  <p className="text-lg font-semibold">
                    You've scored {resultData.exam_data.mark_scored} marks
                  </p>
                  <p className="text-base text-gray-400">
                    Don't worry! Practice more to improve your score.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        <ResultOverview data={resultData.graph_data} />
      </div>

      <div className="border-b my-10" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-0 gap-y-4 md:gap-x-6 md:gap-y-0">
        <div className="bg-[#FFFDE6] border rounded-xl overflow-hidden p-8 flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-lg text-green-600 font-semibold">
                Congratulations
              </p>
              <p className="text-lg md:text-3xl font-semibold">
                {resultData.leaderboard.message}
              </p>
              <p className="text-base text-gray-400">
                Amazing work! Keep it up for more daily challenges!
              </p>
            </div>
            <div className="overflow-hidden w-24 md:h-24">
              <img
                src="/assets/quiz/crown.webp"
                alt="Crown"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <button
            onClick={handleViewLeaderboard}
            className="w-fit border border-primary text-primary bg-[#FFFDE6] rounded-xl px-8 py-2 hover:shadow-lg cursor-pointer"
          >
            View Leaderboard
          </button>
        </div>

        <div className="bg-white border rounded-xl overflow-hidden p-8 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-base text-gray-400 font-semibold">ANSWER KEY</p>
            <p className="text-lg md:text-[1.5rem] max-w-xs">
              Submitted on {resultData?.exam_data?.exam_ended_at}
            </p>
            <p className="text-base text-gray-400">
              Amazing work! Keep it up for more daily challenges!
            </p>
          </div>
          <button
            onClick={handleViewAnswerKey}
            className="w-fit text-primary bg-opal_20 rounded-xl px-8 py-2 hover:shadow-lg cursor-pointer"
          >
            View Answer key
          </button>
        </div>
      </div>

      <div className="border-b my-4 md:my-10" />

      <div className="flex flex-col">
        <p className="text-lg font-semibold">Analytics</p>
        <QuizStats analytics={resultData.exam_data} />
      </div>

      <QuestionList questions={resultData.answer_data} limit={2} />

      <button
        onClick={handleViewAnalytics}
        className="w-full flex items-center justify-center gap-2 mt-6 text-base text-primary font-semibold cursor-pointer"
      >
        <p>View all</p>
        <FaArrowRight />
      </button>
    </div>
  );
};

export default QuizCompletedResult;
