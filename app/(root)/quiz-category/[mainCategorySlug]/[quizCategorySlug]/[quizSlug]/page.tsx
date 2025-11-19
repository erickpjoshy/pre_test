'use client';

import { useParams } from 'next/navigation';
import QuizStartPageUI from './QuizStartPageUI';

export default function QuizPage() {
  const { quizSlug } = useParams() as { quizSlug: string };

  /* ----------------------------------------------------------
   key = slug  ->  React unmounts the old tree and mounts a
   brand-new component instance every time the slug changes.
  ----------------------------------------------------------- */
  return <QuizStartPageUI key={quizSlug} />;
}