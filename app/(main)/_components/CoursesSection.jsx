import CourseList from "@/components/CourseList";

const CoursesSection = async ({ courses }) => {
  return <CourseList courses={courses} />;
};

export default CoursesSection;
