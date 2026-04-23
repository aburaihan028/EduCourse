import CourseDetailsIntro from "./_components/CourseDetailsIntro";
import CourseDetails from "./_components/CourseDetails";
import Testimonials from "./_components/Testimonials";
import { getCoursesDetails } from "@/queries/courses";
import { replaceMongoIdInArray } from "@/lib/convertData";

const SingleCoursePage = async ({ params }) => {
  const { id } = await params;

  const course = await getCoursesDetails(id);

  return (
    <>
      {" "}
      <CourseDetailsIntro course={course} />
      <CourseDetails course={course} />
      {/* Testimonials */}
      {course?.testimonials && (
        <Testimonials
          testimonials={replaceMongoIdInArray(course?.testimonials)}
        />
      )}
    </>
  );
};
export default SingleCoursePage;
