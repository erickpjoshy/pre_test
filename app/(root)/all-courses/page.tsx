import React, { Suspense } from "react";
import CourseFilterPage from "../course/courseFilterPage/CourseFilterPage";

export default function AllCoursesPage() {
  return (
    <div>
      <Suspense fallback={<div className="flex justify-center items-center">Loading courses...</div>}>
        <CourseFilterPage />
      </Suspense>
    </div>
  );
}
