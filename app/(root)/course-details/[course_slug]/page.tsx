import React from 'react';
import CourseDetails from './CourseDetails';
interface PageProps {
  params: Promise<{
    course_slug: string;
  }>;
}

export default async function CourseDetailsContainer({ params }: PageProps) {
  const { course_slug } = await params;
  return (
    <div>
      <CourseDetails course_slug={course_slug} />
    </div>
  );
}
