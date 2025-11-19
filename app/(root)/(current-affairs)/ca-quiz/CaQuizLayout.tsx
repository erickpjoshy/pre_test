import { useState, useEffect } from "react";
import { ImStarEmpty, ImStarFull } from "react-icons/im";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import LanguageSelector from "@/components/shared/LanguageSelector";
import { useCaQuizLanguageList, useGetProfileDetails } from "@/services/api";
import {
  startQuizTimer,
  stopQuizTimer,
  useQuizStore,
} from "@/stores/useQuizStore";
import { CaQuestionSelector } from "./CaQuestionSelector";
import { CaQuizTimer } from "./CaQuizTimer";
import { CaMCQ } from "./CaMCQ";
import { useCaQuizSubmit } from "@/services/api";
import { toast } from "sonner";
import { Modal } from "antd";
import { useRouter } from "next/navigation";

interface Language {
  id: number;
  name: string;
  created: string;
}

interface QuizLayoutProps {
  quizData?: {
    questions: Array<{
      id: number;
      question: string;
      marks: number;
      option1: string;
      option2: string;
      option3: string;
      option4: string;
      correct_option: string;
    }>;
    average_time?: number;
    id: number;
    slug: string;
    duration?: number;
  };
  caType?: string;
}

export default function CaQuizLayout({ quizData, caType }: QuizLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [quizStarted, setQuizStarted] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [initializedQuizSlug, setInitializedQuizSlug] = useState<string | null>(
    null
  );

  const { quizSlug, setQuizSlug, clearQuizSlug, resetQuiz } = useQuizStore();
  const { data: profileData } = useGetProfileDetails();
  const [currentQuizSlug, setCurrentQuizSlug] = useState("");
  const { data: languagesData } = useCaQuizLanguageList(
    caType,
    currentQuizSlug
  );

  const router = useRouter();

  const {
    currentQuestion,
    nextQuestion,
    previousQuestion,
    toggleMarkQuestion,
    isInitialized,
    sections,
    currentQuestionIndex,
    totalTime,
    timeRemaining,
    initializeQuiz,
  } = useQuizStore();

  // Use the generic quiz submit hook with caType
  const { mutate: submitAnswer } = useCaQuizSubmit(caType);

  // Reset quiz state when quizData changes (different quiz selected)
  useEffect(() => {
    if (quizData?.slug && initializedQuizSlug !== quizData.slug) {
      console.log("New quiz detected, resetting state:", quizData.slug);

      // Stop any existing timer
      stopQuizTimer();

      // Clear the previous quiz slug to prevent auto-redirect
      clearQuizSlug();

      // Reset all quiz state
      resetQuiz();
      setQuizStarted(false);
      setIsLoading(true);
      setInitializedQuizSlug(quizData.slug);

      // Initialize with new quiz data
      initializeQuiz(quizData);
      startQuizTimer();

      setIsLoading(false);
    }
  }, [quizData?.slug, initializedQuizSlug, resetQuiz, initializeQuiz, clearQuizSlug]);

  useEffect(() => {
    if (quizData?.slug) {
      setCurrentQuizSlug(quizData.slug);
    }
  }, [quizData?.slug]);

  // Improved type safety for languages data
  const languages: Language[] = Array.isArray(languagesData)
    ? languagesData.filter(
        (lang): lang is Language =>
          typeof lang === "object" &&
          lang !== null &&
          "id" in lang &&
          "name" in lang &&
          "created" in lang
      )
    : [];

  // Submit initial data to indicate quiz has started
  useEffect(() => {
    if (quizData && profileData?.user?.id && !quizStarted && isInitialized) {
      const initialSubmission = {
        exam: quizData.id,
        user: profileData.user.id,
        final_submission: false,
        answers: [
          {
            question: quizData.questions[0].id,
            answer: "",
            seen: true,
            favourite: false,
            time_taken: "00:00:00",
          },
        ],
      };

      submitAnswer(initialSubmission);
      setQuizStarted(true);
      console.log("Initial quiz data submitted");
    }
  }, [quizData, profileData, quizStarted, submitAnswer, isInitialized]);

  // Function to submit all quiz data with time accounting fix
  const submitAllQuizData = () => {
    // Calculate the total time spent on all questions
    const totalTimeSpent = sections[0]?.questions.reduce(
      (total, question) => total + (question.timeSpent || 0),
      0
    );

    // Calculate the expected total time (total quiz time minus time remaining)
    const elapsedTime = totalTime - timeRemaining;

    // Find the difference (unaccounted time)
    const unaccountedTime = Math.max(0, elapsedTime - totalTimeSpent);

    console.log(
      `Total question time: ${totalTimeSpent}s, Elapsed quiz time: ${elapsedTime}s, Unaccounted time: ${unaccountedTime}s`
    );

    // Find the last viewed question (typically the current one unless quiz auto-submitted)
    const lastViewedQuestionIndex = currentQuestionIndex;

    const answers = sections[0]?.questions.map((question, index) => {
      // Calculate adjusted time for the question
      let adjustedTime = question.timeSpent || 0;

      // Add unaccounted time to the last viewed question
      if (index === lastViewedQuestionIndex && unaccountedTime > 0) {
        adjustedTime += unaccountedTime;
      }

      return {
        question: question.id,
        answer: question.selectedAnswer || "",
        seen: question.status !== "unseen",
        favourite: question.isMarked,
        time_taken: formatTime(adjustedTime),
      };
    });

    const answerData = {
      exam: quizData?.id || 0,
      user: profileData?.user?.id,
      final_submission: true,
      answers,
    };

    submitAnswer(answerData, {
      onSuccess: (response) => {
        // Store the slug in the quiz store
        setQuizSlug(response.exam_data.slug);
      },
      onError: (error) => {
        toast.error("Failed to submit quiz. Please try again.");
        console.error(error);
      },
    });
  };

  // Handle quiz submission success and redirect
  useEffect(() => {
    if (quizSlug) {
      console.log(quizSlug, "quizSlug");
      toast.success("Quiz submitted successfully!");
      
      // Navigate to results page
      router.push(`/ca-quiz/${caType}/${quizSlug}`);
      
      // Clear the quiz slug after navigation to prevent future auto-redirects
      setTimeout(() => {
        clearQuizSlug();
      }, 100);
    }
  }, [quizSlug, router, clearQuizSlug, caType]);

  const formatTime = (timeInSeconds: number) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  };

  const handleFinishQuiz = () => {
    setIsModalVisible(true); // Show the confirmation modal
  };

  const handleConfirmFinish = () => {
    setIsModalVisible(false); // Hide the modal
    submitAllQuizData(); // Submit the quiz data
  };

  const handleCancelFinish = () => {
    setIsModalVisible(false); // Hide the modal
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopQuizTimer();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        Loading quiz...
      </div>
    );
  }

  if (!quizData || !sections[0]?.questions?.length) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        No quiz data available
      </div>
    );
  }

  const question = currentQuestion();
  const totalQuestions = sections[0].questions.length;
  const currentQuestionNum = currentQuestionIndex + 1;
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const StarIcon = question.isMarked ? ImStarFull : ImStarEmpty;

  const handleMarkQuestion = () => {
    toggleMarkQuestion(question.id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-0 md:gap-x-8 gap-y-6 md:gap-y-0 py-10">
      <div className="md:col-span-2 flex flex-col w-full gap-4">
        <div className="flex items-center justify-between">
          <LanguageSelector languages={languages} />

          <div className="flex md:hidden items-center gap-2">
            <StarIcon
              className={`h-5 w-5 cursor-pointer ${
                question.isMarked ? "text-yellow-400" : ""
              }`}
              onClick={handleMarkQuestion}
              aria-label={
                question.isMarked ? "Unmark question" : "Mark question"
              }
            />

            <Drawer open={isOpen} onOpenChange={setIsOpen}>
              <DrawerTrigger asChild>
                <button className="border border-primary text-primary rounded-full px-4 py-1 text-sm">
                  Review Answer
                </button>
              </DrawerTrigger>
              <DrawerContent className="h-[63dvh]">
                <div className="px-1">
                  <CaQuestionSelector onSubmitAll={handleFinishQuiz} />
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-base" role="status">
            Question {currentQuestionNum} of {totalQuestions}
          </p>
          <StarIcon
            className={`h-5 w-5 cursor-pointer md:block hidden ${
              question.isMarked ? "text-yellow-400" : ""
            }`}
            onClick={handleMarkQuestion}
            aria-label={question.isMarked ? "Unmark question" : "Mark question"}
          />
        </div>

        <CaQuizTimer
          averageTime={quizData?.average_time?.toString() || "0"}
          onSubmitAll={submitAllQuizData}
        />
        <CaMCQ
          currentQuestion={question}
          examId={quizData?.id || 0}
          userId={profileData?.user?.id || ""}
          CaType={caType || ""}
        />

        <div className="w-full flex justify-between mt-4">
          <button
            className="w-fit border border-primary text-primary rounded-lg px-10 py-2 disabled:opacity-50 cursor-pointer disabled:cursor-auto"
            onClick={previousQuestion}
            disabled={isFirstQuestion}
          >
            Previous
          </button>
          {isLastQuestion ? (
            <>
              <button
                className="md:hidden block w-fit border border-primary bg-primary text-white rounded-lg px-10 py-2 disabled:opacity-50 cursor-pointer disabled:cursor-auto"
                onClick={handleFinishQuiz} // Trigger the modal
              >
                Finish
              </button>
              <button
                className="hidden md:block w-fit border border-primary bg-primary text-white rounded-lg px-10 py-2 disabled:opacity-50 cursor-pointer disabled:cursor-auto"
                onClick={nextQuestion}
                disabled={isLastQuestion}
              >
                Next
              </button>
            </>
          ) : (
            <button
              className="w-fit border border-primary bg-primary text-white rounded-lg px-10 py-2 disabled:opacity-50 cursor-pointer disabled:cursor-auto"
              onClick={nextQuestion}
              disabled={isLastQuestion}
            >
              Next
            </button>
          )}
        </div>
      </div>

      <div className="md:col-span-1 border rounded-xl hidden md:block">
        <CaQuestionSelector onSubmitAll={handleFinishQuiz} />
      </div>

      {/* Ant Design Modal for Confirmation */}
      <Modal
        open={isModalVisible}
        centered
        footer={null}
        onCancel={handleCancelFinish}
        closable={false}
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="font-semibold text-base text-center">
            Are you sure you want to finish the quiz?
          </p>
          <p className="text-center text-gray-600 max-w-[90%]">
            Once you finish, you will not be able to change your answers.
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              className="w-fit border border-primary text-primary rounded-lg px-10 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={handleCancelFinish}
            >
              No
            </button>
            <button
              className="w-fit border border-primary bg-primary text-white rounded-lg px-10 py-2 hover:bg-primary-dark transition-colors cursor-pointer"
              onClick={handleConfirmFinish}
            >
              Yes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}