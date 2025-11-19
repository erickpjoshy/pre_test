import { useEffect, useId, useRef, useCallback } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useQuizStore } from "@/stores/useQuizStore";
import type { Question } from "@/stores/useQuizStore";
import { useCaQuizResultData, useQuizResultData } from "@/services/api";

interface MCQProps {
  currentQuestion: Question;
  examId: number;
  userId: string;
  CaType: string;
}

export function CaMCQ({ currentQuestion, examId, userId, CaType }: MCQProps) { 
  const id = useId();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastUpdateRef = useRef<number>(Date.now());
  const submitTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const {
    selectedLanguage,
    answerQuestion,
    updateQuestionTime,
    currentQuestionIndex,
    setSelectedLanguage,
  } = useQuizStore();

  const { mutate: submitAnswer } = useCaQuizResultData(CaType);

  // Debounced submit function
  const debouncedSubmit = useCallback(
    (data: any) => {
      if (submitTimeoutRef.current) {
        clearTimeout(submitTimeoutRef.current);
      }
      submitTimeoutRef.current = setTimeout(() => {
        submitAnswer(data);
      }, 300);
    },
    [submitAnswer]
  );

  // Reset language when question changes
  useEffect(() => {
    setSelectedLanguage("English");
  }, [currentQuestionIndex, setSelectedLanguage]);

  // Get content based on selected language with proper fallback
  const getLocalizedContent = () => {
    if (!currentQuestion.translations || !selectedLanguage) {
      return currentQuestion.content;
    }

    if (!currentQuestion.translations[selectedLanguage]) {
      return currentQuestion.content;
    }

    return (
      currentQuestion.translations[selectedLanguage] || currentQuestion.content
    );
  };

  const content = getLocalizedContent();

  // Handle language fallback
  useEffect(() => {
    if (
      selectedLanguage &&
      currentQuestion.translations &&
      !currentQuestion.translations[selectedLanguage]
    ) {
      setSelectedLanguage("English");
    }
  }, [selectedLanguage, currentQuestion.translations, setSelectedLanguage]);

  useEffect(() => {
    lastUpdateRef.current = Date.now();

    updateQuestionTime(
      currentQuestion.id,
      currentQuestion.timeSpent,
      lastUpdateRef.current
    );

    const updateTimer = () => {
      const now = Date.now();
      const timeDiff = (now - lastUpdateRef.current) / 1000;

      if (timeDiff >= 1) {
        const newTimeSpent = Math.floor(currentQuestion.timeSpent + timeDiff);
        updateQuestionTime(currentQuestion.id, newTimeSpent, now);
        lastUpdateRef.current = now;
      }
    };

    timerRef.current = setInterval(updateTimer, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (submitTimeoutRef.current) {
        clearTimeout(submitTimeoutRef.current);
        submitTimeoutRef.current = null;
      }
      updateTimer();
    };
  }, [currentQuestion.id, currentQuestion.timeSpent, updateQuestionTime]);

  const handleAnswerChange = (value: string) => {
    answerQuestion(currentQuestion.id, value);

    const answerData = {
      exam: examId,
      user: userId,
      final_submission: false,
      answers: [
        {
          question: currentQuestion.id,
          answer: value,
          seen: true,
          favourite: false,
          time_taken: formatTime(currentQuestion.timeSpent),
        },
      ],
    };

    debouncedSubmit(answerData);
  };

  const formatTime = (timeInSeconds: number) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  };

  if (!content || !content.options) {
    return (
      <div className="py-4">
        <p>Question content unavailable in selected language</p>
      </div>
    );
  }

  return (
    <div className="py-4">
      {/* Question */}
      <div className="font-semibold text-lg mb-6 flex items-start gap-2">
        <span className="flex-shrink-0">{currentQuestionIndex + 1}.</span>
        <div
          className="flex-1 break-words"
          dangerouslySetInnerHTML={{ __html: content.question }}
        />
      </div>

      {/* Options - Fixed layout with proper text constraint */}
      <RadioGroup
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        value={currentQuestion.selectedAnswer}
        onValueChange={handleAnswerChange}
      >
        {content.options.map((option) => (
          <div
            key={option.value}
            className={`
              relative flex items-start space-x-3 rounded-lg 
              border p-4 shadow-sm transition-all duration-200
              cursor-pointer hover:border-gray-300 hover:bg-gray-50
              h-full min-h-[60px] overflow-hidden
              ${
                currentQuestion.selectedAnswer === option.value
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-gray-200"
              }
            `}
            onClick={() => handleAnswerChange(option.value)}
          >
            <RadioGroupItem
              value={option.value}
              id={`${id}-${option.value}`}
              checked={currentQuestion.selectedAnswer === option.value}
              className="flex-shrink-0 mt-0.5"
            />
            <Label
              htmlFor={`${id}-${option.value}`}
              className="flex flex-1 flex-col sm:flex-row sm:items-start sm:space-x-2 cursor-pointer min-w-0 w-full overflow-hidden"
            >
              <span className="font-semibold text-gray-700 flex-shrink-0 mt-0.5 min-w-[20px]">
                {option.option}.
              </span>
              <span
                className="text-gray-900 flex-1 min-w-0 overflow-hidden"
                style={{
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                  whiteSpace: "normal",
                  hyphens: "auto",
                  display: "block",
                  width: "100%",
                  maxWidth: "100%",
                }}
                dangerouslySetInnerHTML={{ __html: option.label }}
              />
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

export default CaMCQ;