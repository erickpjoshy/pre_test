'use client';

import BreadCrumb from '@/components/shared/BreadCrumb';
import { useParams } from 'next/navigation';
import { useStateStore } from '@/stores/stateStore';
import { useQuizQuestions } from '@/services/api';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import QuizInstructions from '@/app/(root)/quiz/QuizInstructions';
import QuizLayout from '@/app/(root)/quiz/QuizLayout';

export default function QuizStartPage() {
  const params = useParams();
  const mainCategorySlug = params.mainCategorySlug as string;
  const quizCategorySlug = params.quizCategorySlug as string;
  const quizSlug = params.quizSlug as string;

  const queryClient = useQueryClient();

  // Get quiz questions data
  const { data: QuizData, isSuccess } = useQuizQuestions(quizSlug);

  // Use Zustand store
  const { isQuizStarted, startQuiz, resetQuizState } = useStateStore();

  // Reset quiz state when navigating to a new quiz
  useEffect(() => {
    resetQuizState();
  }, [quizSlug, resetQuizState]);

  // Effect to refetch quizList when quiz questions are successfully fetched
  useEffect(() => {
    if (isSuccess && QuizData) {
      // Invalidate and refetch the quizList query
      queryClient.invalidateQueries({ queryKey: ['quizList'] });
    }
  }, [isSuccess, QuizData, queryClient]);

  // Extract only necessary data
  const instructionData = QuizData
    ? {
        instructions: QuizData.instructions,
        start_date: QuizData.start_date,
        start_time: QuizData.start_time,
        average_time: QuizData.average_time,
        total_questions: QuizData.total_questions,
        total_marks: QuizData.total_marks,
      }
    : {
        instructions: '',
        start_date: '',
        start_time: '',
        average_time: '',
        total_questions: 0,
        total_marks: 0,
      };

  return (
    <div className="container mx-auto">
      <p className="text-4xl font-medium mb-4">Daily quiz</p>
      <BreadCrumb
        path={[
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
          {
            name: `${quizSlug}`,
            path: `/quiz-category/${mainCategorySlug}/${quizCategorySlug}/${quizSlug}`,
          },
        ]}
      />
      {!isQuizStarted ? (
        <QuizInstructions
          onGetStarted={startQuiz}
          instructionData={instructionData}
        />
      ) : (
        <QuizLayout quizData={QuizData} />
      )}
    </div>
  );
}
