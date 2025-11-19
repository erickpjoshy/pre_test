"use client";
import { useEffect } from "react";
import LanguageSelector from "@/components/shared/LanguageSelector";
import { useCaQuizLanguageList, useCaQuizResult } from "@/services/api";
import {
  startQuizTimer,
  stopQuizTimer,
  useQuizStore,
} from "@/stores/useQuizStore";
import { CaMCQAnswerKey, AnswerData, QuestionData } from "./CaMCQAnswerKey";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { useParams } from "react-router-dom";

type BreadCrumbPath = {
  name: string;
  path: string;
};

interface QuizResult {
  question_data: QuestionData[];
  answer_data: AnswerData[];
}

interface SimplifiedQuestion {
  id: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  marks: number;
  correct_option: string;
  translations?: Record<string, SimplifiedQuestion>; // Add translations if needed
}

interface QuizData {
  questions: SimplifiedQuestion[];
  duration?: number; // duration in seconds
}

export default function CaQuizAnswerKey({
  caType,
  examCaSlug,
  weeklyCaSlug,
}: {
  caType: string;
  examCaSlug: string;
  weeklyCaSlug: string;
}) {
  const breadcrumbPaths: BreadCrumbPath[] = [
    { name: "Home", path: "/" },
    { name: "Current Affairs", path: "/current-affairs" },
    { name: "Leaderboard", path: `/quiz/leaderboard` },
  ];

  const { data: resultData } = useCaQuizResult(caType, weeklyCaSlug);
  const answerkey = resultData as QuizResult;

  const { data: languagesData } = useCaQuizLanguageList(caType, examCaSlug);
  const {
    nextQuestion,
    previousQuestion,
    currentQuestionIndex,
    sections,
    currentQuestion: getCurrentQuestion,
    initializeQuiz,
    selectedLanguage,
    setSelectedLanguage,
  } = useQuizStore();

  const languages = Array.isArray(languagesData)
    ? languagesData.filter(
        (lang): lang is { id: number; name: string; created: string } =>
          typeof lang === "object" &&
          lang !== null &&
          "id" in lang &&
          "name" in lang
      )
    : [];

  // Initialize quiz data when resultData is available
  useEffect(() => {
    if (answerkey?.question_data) {
      // Map the question data to match the SimplifiedQuestion interface from useQuizStore
      const questionsWithRequiredProps = answerkey.question_data.map((q) => {
        // Ensure the correct_option is never undefined to match the expected type
        const correct_option = q.correct_option || q.correctAnswer || "";

        return {
          ...q,
          marks: 1, // Default value for marks
          correct_option, // Ensure this is never undefined
          // Add any other required properties from SimplifiedQuestion
        } as unknown as SimplifiedQuestion; // Use type assertion to resolve the conflict
      });

      // Create the quiz data object with the proper shape
      const quizData = {
        questions: questionsWithRequiredProps,
        duration: 30 * 60, // Default duration (30 minutes)
      } as QuizData; // Type assertion to match the expected QuizData type

      initializeQuiz(quizData);

      // Initialize language to English when quiz data is loaded
      setSelectedLanguage("English");
    }
  }, [answerkey, initializeQuiz, setSelectedLanguage]);

  useEffect(() => {
    startQuizTimer();
    return () => stopQuizTimer();
  }, []);

  // Get the current question from the store
  const currentQuestion = getCurrentQuestion();

  // Find the corresponding answer data for the current question
  const currentAnswer = answerkey?.answer_data?.find(
    (a) => a.question === currentQuestion.id
  );

  // Get explanation for the current question from answer data
  // If not available, provide a default message
  // Fixed getExplanation function for QuizAnswerKey component
  const getExplanation = () => {
    if (!currentAnswer) {
      return "You did not answer this question. Review the correct answer above.";
    }

    // Check if there's a direct explanation in the answer data
    if (currentAnswer.explanation) {
      // Check for translated explanation if available
      if (
        selectedLanguage &&
        currentAnswer.translations &&
        typeof currentAnswer.translations === "object"
      ) {
        const translationEntry = Object.entries(
          currentAnswer.translations
        ).find(([lang]) => lang === selectedLanguage);

        if (translationEntry && translationEntry[1]?.explanation) {
          return translationEntry[1].explanation;
        }
      }
      return currentAnswer.explanation;
    }

    // If no direct explanation, check for explanation in the question data
    const questionData = answerkey?.question_data.find(
      (q: QuestionData) => q.id === currentQuestion.id
    );

    // Check if questionData has explanation property before accessing it
    if (
      questionData &&
      "explanation" in questionData &&
      questionData.explanation
    ) {
      // Check for translated explanation in question data
      if (selectedLanguage && questionData.translations) {
        const translationEntry = Array.isArray(questionData.translations)
          ? questionData.translations.find(
              (t) =>
                t &&
                typeof t === "object" &&
                "language" in t &&
                t.language === selectedLanguage
            )
          : null;

        if (
          translationEntry &&
          typeof translationEntry === "object" &&
          "translated_explanation" in translationEntry &&
          translationEntry.translated_explanation
        ) {
          return translationEntry.translated_explanation;
        }
      }
      return questionData.explanation;
    }

    // If no explanation found, provide default feedback based on correctness
    const isCorrect = currentAnswer.is_correct;

    if (isCorrect) {
      return "Great job! You selected the correct answer.";
    } else if (currentAnswer.answer) {
      return `Your answer was incorrect. The correct option is ${getCorrectOptionLabel(
        currentQuestion.correctAnswer || currentQuestion.correct_option || ""
      )}.`;
    } else {
      return "You did not answer this question. Review the correct answer above.";
    }
  };

  // Helper function to get the label (A, B, C, D) for option value
  const getCorrectOptionLabel = (optionValue: string) => {
    switch (optionValue) {
      case "1":
        return "A";
      case "2":
        return "B";
      case "3":
        return "C";
      case "4":
        return "D";
      default:
        return "";
    }
  };

  // When the language changes, check if the current question has a translation
  // for the selected language and fallback to English if not
  useEffect(() => {
    if (
      selectedLanguage &&
      currentQuestion.translations &&
      typeof currentQuestion.translations === "object" &&
      !currentQuestion.translations[selectedLanguage]
    ) {
      setSelectedLanguage("English");
    }
  }, [selectedLanguage, currentQuestion.translations, setSelectedLanguage]);

  // Error handling
  if (!answerkey?.question_data) {
    return <div>Loading quiz data...</div>;
  }

  if (!sections[0]?.questions?.length) {
    return <div>No questions available.</div>;
  }

  return (
    <div className="container mx-auto">
      <BreadCrumb path={breadcrumbPaths} />
      <div className="flex flex-col pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-0 md:gap-x-8 gap-y-6 md:gap-y-0 pt-10">
          <div className="md:col-span-2 flex flex-col w-full gap-4">
            <div className="flex items-center justify-between">
              <LanguageSelector languages={languages} />
            </div>
            <div className="flex justify-between">
              <p className="text-base">
                Questions {currentQuestionIndex + 1}/
                {sections[0]?.questions.length || 0}
              </p>
            </div>
            {/* Pass only the current question and answer */}
            {currentQuestion && (
              <CaMCQAnswerKey
                questionData={[currentQuestion]}
                answerData={currentAnswer ? [currentAnswer] : []}
              />
            )}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="bg-green-600 w-3 h-3 rounded-full"></div>
                <p className="text-sm">Correct Answer</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-red-600 w-3 h-3 rounded-full"></div>
                <p className="text-sm">Your Answer</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-2 mt-6">
          <p className="text-xl font-semibold">Explanation</p>
          <div
            className="text-sm text-gray-600 leading-7 tracking-wide"
            dangerouslySetInnerHTML={{ __html: getExplanation() }}
          />
        </div>
        <div className="w-full flex justify-between mt-6">
          <button
            className="w-fit border border-primary text-primary rounded-lg px-10 py-2 disabled:opacity-50"
            onClick={previousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            <p className="text-sm">Previous</p>
          </button>
          <button
            className="w-fit border border-primary bg-primary text-white rounded-lg px-10 py-2 disabled:opacity-50"
            onClick={nextQuestion}
            disabled={
              currentQuestionIndex === (sections[0]?.questions.length || 0) - 1
            }
          >
            <p className="text-sm">Next</p>
          </button>
        </div>
      </div>
    </div>
  );
}
