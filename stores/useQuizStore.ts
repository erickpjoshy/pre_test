// stores/useQuizStore.ts
import { create } from "zustand";

// Type Definitions
export type QuestionStatus = "answered" | "unanswered" | "unseen" | "marked";

interface QuestionOption {
  value: string;
  option: string;
  label: string;
}

interface QuestionContent {
  question: string;
  options: QuestionOption[];
}

export interface Question {
  id: number;
  status: QuestionStatus;
  isMarked: boolean;
  content: QuestionContent;
  timeSpent: number;
  lastActiveTime: number | null;
  selectedAnswer?: string;
  correctAnswer: string;
  correct_option?: string;
  chosenAnswer?: string;
  translations?: Record<string, QuestionContent>;
}

export interface Section {
  title: string;
  questions: Question[];
}

export interface Stats {
  answered: number;
  unanswered: number;
  unseen: number;
  marked: number;
}

// API Types
interface BaseQuestion {
  id: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
}

interface APIQuestion extends BaseQuestion {
  translations: any[];
  marks: number;
  image: string | null;
  created_at: string;
  exam: number;
}

interface SimplifiedQuestion extends BaseQuestion {
  marks: number;
  correct_option: string;
}

interface APIQuizData {
  id: number;
  questions: APIQuestion[];
  name: string;
  instructions: string;
  total_questions: number;
  total_marks: number;
  duration?: number; // duration in seconds
  average_time?: string;
  slug: string; // Add slug to track quiz identity
}

interface SimplifiedQuizData {
  questions: SimplifiedQuestion[];
  duration?: number; // duration in seconds
  slug?: string; // Add slug to track quiz identity
}

type QuizData = APIQuizData | SimplifiedQuizData;

// Store Interface
interface QuizStore {
  // State
  currentQuestionIndex: number;
  totalTime: number;
  timeRemaining: number;
  sections: Section[];
  isInitialized: boolean;
  currentQuizId: string | null; // Track current quiz to detect changes

  quizSlug: string | null;
  setQuizSlug: (slug: string) => void;
  clearQuizSlug: () => void; // Add method to clear quiz slug

  selectedLanguage: string;
  setSelectedLanguage: (language: string) => void;

  // Computed values
  currentQuestion: () => Question;
  stats: () => Stats;

  // Actions
  nextQuestion: () => void;
  previousQuestion: () => void;
  jumpToQuestion: (index: number) => void;
  answerQuestion: (questionId: number, answer: string) => void;
  toggleMarkQuestion: (questionId: number) => void;
  updateTime: (timeRemaining: number) => void;
  setTotalTime: (totalTime: number) => void;
  updateQuestionTime: (
    questionId: number,
    timeSpent: number,
    lastActiveTime: number | null
  ) => void;
  changeLanguage: (language: string) => void;
  resetQuiz: () => void;
  initializeQuiz: (quizData: QuizData) => void;
}

// Helper Functions
const getDefaultQuestion = (): Question => ({
  id: 0,
  status: "unseen",
  isMarked: false,
  content: {
    question: "",
    options: [],
  },
  timeSpent: 0,
  lastActiveTime: null,
  correctAnswer: "",
});


const parseDurationFromTimeString = (
  timeStr: string | undefined
): number | null => {
  if (!timeStr) return null;
  const parts = timeStr.split(":").map(Number);
  if (parts.length !== 3) return null;
  const [h, m, s] = parts;
  if (isNaN(h) || isNaN(m) || isNaN(s)) return null;
  return h * 3600 + m * 60 + s;
};

const isAPIQuizData = (data: QuizData): data is APIQuizData => {
  return "id" in data && "name" in data && "instructions" in data;
};

const transformQuestionToStoreQuestion = (
  question: APIQuestion | SimplifiedQuestion
): Question => {
  const base: Question = {
    id: question.id,
    status: "unseen",
    isMarked: false,
    content: {
      question: question.question,
      options: [
        { value: "1", option: "A", label: question.option1 },
        { value: "2", option: "B", label: question.option2 },
        { value: "3", option: "C", label: question.option3 },
        { value: "4", option: "D", label: question.option4 },
      ],
    },
    timeSpent: 0,
    lastActiveTime: null,
    correctAnswer: "correct_option" in question ? question.correct_option : "",
    translations: {},
  };

  // Map translations if they exist
  if ("translations" in question && Array.isArray(question.translations)) {
    base.translations = question.translations.reduce((acc, translation) => {
      if (translation.language && translation.translated_question) {
        acc[translation.language] = {
          question: translation.translated_question,
          options: [
            { value: "1", option: "A", label: translation.translated_option1 },
            { value: "2", option: "B", label: translation.translated_option2 },
            { value: "3", option: "C", label: translation.translated_option3 },
            { value: "4", option: "D", label: translation.translated_option4 },
          ],
        };
      }
      return acc;
    }, {} as Question["translations"]);
  }

  return base;
};

const transformQuizDataToStoreData = (quizData: QuizData): Section[] => {
  return [
    {
      title: isAPIQuizData(quizData) ? quizData.name : "Quiz",
      questions: quizData.questions.map(transformQuestionToStoreQuestion),
    },
  ];
};

// Create Store
export const useQuizStore = create<QuizStore>((set, get) => ({
  // Initial State
  currentQuestionIndex: 0,
  totalTime: 0,
  timeRemaining: 0,
  sections: [],
  isInitialized: false,
  currentQuizId: null, // Track current quiz
  selectedLanguage: "English",
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),

  quizSlug: null,
  setQuizSlug: (slug) => set({ quizSlug: slug }),
  clearQuizSlug: () => set({ quizSlug: null }), // Add method to clear quiz slug

  // Computed Values
  currentQuestion: () => {
    const state = get();
    const question = state.sections[0]?.questions[state.currentQuestionIndex];
    return question || getDefaultQuestion();
  },

  stats: () => {
    const state = get();
    return (state.sections[0]?.questions || []).reduce(
      (acc, q) => {
        if (q.status === "answered") acc.answered++;
        else if (q.status === "unanswered") acc.unanswered++;
        else if (q.status === "unseen") acc.unseen++;
        if (q.isMarked) acc.marked++;
        return acc;
      },
      { answered: 0, unanswered: 0, unseen: 0, marked: 0 }
    );
  },

  // Actions
  nextQuestion: () =>
    set((state) => {
      const currentIndex = state.currentQuestionIndex;
      const nextIndex = Math.min(
        currentIndex + 1,
        (state.sections[0]?.questions.length || 1) - 1
      );

      // Update the next question's status when we move to it
      const updatedQuestions = state.sections[0]?.questions.map((q, idx) => {
        if (idx === nextIndex && q.status === "unseen") {
          return { ...q, status: "unanswered" as QuestionStatus };
        }
        return q;
      });

      return {
        currentQuestionIndex: nextIndex,
        sections: [
          {
            ...state.sections[0],
            questions: updatedQuestions || state.sections[0]?.questions,
          },
        ],
      };
    }),

  previousQuestion: () =>
    set((state) => {
      const currentIndex = state.currentQuestionIndex;
      const prevIndex = Math.max(currentIndex - 1, 0);

      // Update the previous question's status when we move to it
      const updatedQuestions = state.sections[0]?.questions.map((q, idx) => {
        if (idx === prevIndex && q.status === "unseen") {
          return { ...q, status: "unanswered" as QuestionStatus };
        }
        return q;
      });

      return {
        currentQuestionIndex: prevIndex,
        sections: [
          {
            ...state.sections[0],
            questions: updatedQuestions || state.sections[0]?.questions,
          },
        ],
      };
    }),

  jumpToQuestion: (index) =>
    set((state) => {
      if (!state.sections[0]) return state;

      const newQuestions = [...state.sections[0].questions];
      newQuestions[index] = {
        ...newQuestions[index],
        status:
          newQuestions[index].status === "unseen"
            ? "unanswered"
            : newQuestions[index].status,
      };

      return {
        currentQuestionIndex: index,
        sections: [
          {
            ...state.sections[0],
            questions: newQuestions,
          },
        ],
      };
    }),

  answerQuestion: (questionId, answer) =>
    set((state) => ({
      sections: state.sections.map((section) => ({
        ...section,
        questions: section.questions.map((q) =>
          q.id === questionId
            ? { ...q, status: "answered", selectedAnswer: answer }
            : q
        ),
      })),
    })),

  toggleMarkQuestion: (questionId) =>
    set((state) => ({
      sections: state.sections.map((section) => ({
        ...section,
        questions: section.questions.map((q) =>
          q.id === questionId ? { ...q, isMarked: !q.isMarked } : q
        ),
      })),
    })),

  updateTime: (timeRemaining) => set({ timeRemaining }),

  setTotalTime: (totalTime) => set({ totalTime, timeRemaining: totalTime }),

  updateQuestionTime: (questionId, timeSpent, lastActiveTime) =>
    set((state) => ({
      sections: state.sections.map((section) => ({
        ...section,
        questions: section.questions.map((q) =>
          q.id === questionId ? { ...q, timeSpent, lastActiveTime } : q
        ),
      })),
    })),

  changeLanguage: (language) => set({ selectedLanguage: language }),

  resetQuiz: () =>
    set(() => ({
      currentQuestionIndex: 0,
      totalTime: 0,
      timeRemaining: 0,
      sections: [],
      selectedLanguage: "English",
      isInitialized: false,
      currentQuizId: null,
      quizSlug: null, // Clear quiz slug on reset
    })),

  initializeQuiz: (quizData) => {
    stopQuizTimer();

    const state = get();
    const quizId = isAPIQuizData(quizData)
      ? quizData.slug
      : quizData.slug || `quiz_${quizData.questions[0]?.id}`;

    if (state.currentQuizId !== quizId || !state.isInitialized) {
      // Reset store and clear quiz slug for new quiz
      set({
        currentQuestionIndex: 0,
        totalTime: 0,
        timeRemaining: 0,
        sections: [],
        selectedLanguage: "English",
        isInitialized: false,
        currentQuizId: null,
        quizSlug: null, // Clear quiz slug when initializing new quiz
      });

      const sections = transformQuizDataToStoreData(quizData);
      if (sections[0]?.questions?.[0]) {
        sections[0].questions[0].status = "unanswered";
      }

      // 🔍 Determine duration ONLY from data — no fallback!
      let effectiveDuration = 0;

      // 1. Use numeric duration if valid
      if (quizData.duration != null) {
        const num = Number(quizData.duration);
        if (!isNaN(num) && num > 0) {
          effectiveDuration = Math.floor(num);
        }
      }
      // 2. Fallback to average_time string (only for full API data)
      else if (isAPIQuizData(quizData) && quizData.average_time) {
        const parsed = parseDurationFromTimeString(quizData.average_time);
        if (parsed !== null && parsed > 0) {
          effectiveDuration = parsed;
        }
      }

      // Apply the computed duration (could be 0)
      set({
        sections,
        currentQuestionIndex: 0,
        totalTime: effectiveDuration,
        timeRemaining: effectiveDuration,
        isInitialized: true,
        currentQuizId: quizId,
      });

      // Start timer ONLY if we have a positive duration
      if (effectiveDuration > 0) {
        startQuizTimer();
      }
    }
  },
}));

// Timer Middleware
let timerInterval: ReturnType<typeof setInterval> | null = null;

export const startQuizTimer = () => {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    const state = useQuizStore.getState();
    if (state.timeRemaining >= 0) {
      useQuizStore.getState().updateTime(state.timeRemaining - 1);
    } else {
      stopQuizTimer();
    }
  }, 1000);
};

export const stopQuizTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
};