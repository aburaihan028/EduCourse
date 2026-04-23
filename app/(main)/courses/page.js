import SearchCourse from "./_components/SearchCourse";
import SortComponent from "./_components/SortComponent";
import CategoryFilter from "./_components/CategoryFilter";
import { getCoursesList } from "@/queries/courses";
import CoursesSection from "../_components/CoursesSection";
import ActiveFilter from "./_components/ActiveFilter";
import { Suspense } from "react";
import CourseSkeleton from "@/skeletons/CourseSkeleton";
import Form from "next/form";
import { Button } from "@/components/ui/button";

const CATEGORY_OPTIONS = [
  {
    id: 1,
    label: "Design",
    value: "design",
  },

  {
    id: 3,
    label: "Development",
    value: "development",
  },
  {
    id: 4,
    label: "Marketing",
    value: "marketing",
  },
  {
    id: 5,
    label: "IT & Software",
    value: "it-software",
  },
  {
    id: 6,
    label: "Personal Development",
    value: "personal-development",
  },
  {
    id: 7,
    label: "Business",
    value: "business",
  },
  {
    id: 8,
    label: "Photography",
    value: "photography",
  },
  {
    id: 9,
    label: "Music",
    value: "music",
  },
];

const CoursesPage = async ({ searchParams }) => {
  const { query, category, sort } = await searchParams;

  const courses = await getCoursesList(query, category, sort);

  return (
    <section
      id="courses"
      className="space-y-6 dark:bg-transparent py-6 px-4 md:px-10 lg:px-20 xl:px-32"
    >
      {/* <h2 className="text-xl md:text-2xl font-medium">All Courses</h2> */}
      {/* header */}
      <div className="flex items-baseline justify-between  border-gray-200 border-b pb-6 flex-col gap-4 lg:flex-row">
        <SearchCourse query={query} />

        <div className="flex items-center justify-end gap-2 max-lg:w-full">
          <SortComponent sort={sort} />

          {/* Filter Menus For Mobile */}
          {/* <MobileFilter /> */}
        </div>
      </div>
      {/* header ends */}
      {/* active filters */}
      <ActiveFilter activeCategory={category} />

      <section className="pb-24 pt-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
          {/* Filters */}
          {/* these component can be re use for mobile also */}
          <div className="hidden lg:block lg:col-span-1">
            {/* Categories filter */}
            <Form action="/courses" className="flex flex-col space-y-6">
              <Button variant="default" size="lg" className="w-full">
                Apply Filters
              </Button>
              <CategoryFilter selectedCategories={category} />
            </Form>
          </div>

          {/* Course List */}
          <div className="lg:col-span-3">
            <Suspense fallback={<CourseSkeleton />}>
              <CoursesSection courses={courses} />
            </Suspense>
          </div>
        </div>
      </section>
    </section>
  );
};
export default CoursesPage;
