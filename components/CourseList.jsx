import React from "react";
import CourseCard from "./CourseCard";

const CourseList = ({ courses = [] }) => {
  if (courses.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">
          No courses found matching your criteria.
        </p>
      </div>
    );
  }
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {courses.map((course) => (
        <CourseCard key={course?.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;
