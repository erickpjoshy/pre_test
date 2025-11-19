import { useId } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import { useQuizStore } from "@/stores/useQuizStore";

// Define the types here
export interface AnswerData {
  id?: number; // Optional to match both use cases
  question: number; // Question ID
  answer: string; // User's answer
  is_correct: boolean;
  question_text?: string;
  explanation?: string;
  translations?: {
    [language: string]: {
      explanation: string;
    };
  };
}

// Updated to include optional explanation property
export interface QuestionData {
  id: number;
  question?: string;
  option1?: string;
  option2?: string;
  option3?: string;
  option4?: string;
  correct_option?: string;
  correctAnswer?: string;
  explanation?: string; // Added this property
  content?: {
    question: string;
    options: Array<{
      value: string;
      option: string;
      label: string;
    }>;
  };
  translations?:
    | {
        [language: string]: {
          question: string;
          options: Array<{
            value: string;
            option: string;
            label: string;
          }>;
        };
      }
    | Array<{
        language: string;
        translated_explanation?: string;
        // Add other translation fields if needed
      }>;
}

interface MCQAnswerKeyProps {
  questionData: QuestionData[];
  answerData: AnswerData[];
}

export function CaMCQAnswerKey({
  questionData,
  answerData,
}: MCQAnswerKeyProps) {
  const id = useId();
  const { currentQuestionIndex, selectedLanguage } = useQuizStore();

  // Helper function to get the user's answer for a question
  const getUserAnswer = (questionId: number) => {
    const answer = answerData.find((a) => a.question === questionId);
    return answer ? answer.answer : null;
  };

  // Get content based on selected language with proper fallback
  const getLocalizedContent = (question: QuestionData) => {
    // Default content structure
    const defaultContent = {
      question: question.question || "",
      options: [
        { value: "1", option: "A", label: question.option1 || "" },
        { value: "2", option: "B", label: question.option2 || "" },
        { value: "3", option: "C", label: question.option3 || "" },
        { value: "4", option: "D", label: question.option4 || "" },
      ],
    };

    // If there's no translations or selected language, return default content
    if (!question.translations || !selectedLanguage) {
      return question.content || defaultContent;
    }

    // Check if translations is an object with language keys
    if (!Array.isArray(question.translations)) {
      // Check if the selected language translation exists
      if (!question.translations[selectedLanguage]) {
        // Reset to default content
        return question.content || defaultContent;
      }

      return (
        question.translations[selectedLanguage] ||
        question.content ||
        defaultContent
      );
    }

    // If translations is an array, use the default content
    return question.content || defaultContent;
  };

  const getOptionStyle = (
    optionValue: string,
    correctOption: string,
    userAnswer?: string | null
  ) => {
    const isCorrect = optionValue === correctOption;
    const isUserAnswer = optionValue === userAnswer;

    let styles = `
      relative flex items-center justify-between gap-2 rounded-lg 
      border p-4 shadow-sm shadow-black/5 
      transition-colors duration-200
    `;

    if (isCorrect) {
      styles += " border-green-500 bg-green-50";
    } else if (isUserAnswer && !isCorrect) {
      styles += " border-red-500 bg-red-50";
    } else {
      styles += " border-input";
    }

    return styles;
  };

  const getTextStyle = (
    optionValue: string,
    correctOption: string,
    userAnswer?: string | null
  ) => {
    const isCorrect = optionValue === correctOption;
    const isUserAnswer = optionValue === userAnswer;

    if (isCorrect) {
      return "text-green-600";
    } else if (isUserAnswer && !isCorrect) {
      return "text-red-600";
    }
    return "";
  };

  return (
    <div className="pb-4">
      {questionData.map((question) => {
        const userAnswer = getUserAnswer(question.id);

        // Get localized content
        const localizedContent = getLocalizedContent(question);

        // Handle both store format and API format
        const questionText = localizedContent.question || "";
        const correctOption =
          question.correctAnswer || question.correct_option || "";

        // Get options - using localized content
        const options = localizedContent.options || [
          { value: "1", option: "A", label: question.option1 || "" },
          { value: "2", option: "B", label: question.option2 || "" },
          { value: "3", option: "C", label: question.option3 || "" },
          { value: "4", option: "D", label: question.option4 || "" },
        ];

        // Use the current question index from the quiz store
        const displayQuestionNumber = currentQuestionIndex + 1;

        return (
          <div key={question.id} className="mb-2">
            <div className="font-semibold text-lg mb-4 flex items-start gap-1">
              <span>{displayQuestionNumber}.</span>{" "}
              <span
                style={{ display: "inline" }}
                dangerouslySetInnerHTML={{ __html: questionText }}
              />
            </div>
            <RadioGroup
              className="grid grid-cols-1 md:grid-cols-2 gap-2"
              value={userAnswer || ""}
              disabled
            >
              {options.map((option) => (
                <div
                  key={option.value}
                  className={getOptionStyle(
                    option.value,
                    correctOption,
                    userAnswer
                  )}
                >
                  <Label
                    htmlFor={`${id}-${question.id}-${option.value}`}
                    className={`order-1 flex items-center gap-2 w-full ${getTextStyle(
                      option.value,
                      correctOption,
                      userAnswer
                    )}`}
                  >
                    <span className="font-semibold">{option.option}.</span>
                    <span
                      className="flex-1"
                      dangerouslySetInnerHTML={{ __html: option.label }}
                    />{" "}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );
      })}
    </div>
  );
}
