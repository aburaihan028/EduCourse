import { cn } from "@/lib/utils";
import { getLesson } from "@/queries/lesson";
import { Tv } from "lucide-react";
import React from "react";

const CourseLessonList = async ({ lessonId }) => {
  const lesson = await getLesson(lessonId);

  return (
    <>
      <button
        type="button"
        className={cn(
          "text-slate-500 text-sm font-medium  transition-all hover:text-slate-600 w-full",
        )}
      >
        <div className="flex items-center gap-x-2">
          <Tv size={16} className={cn("text-slate-500")} />
          {lesson?.title}
        </div>
      </button>
    </>
  );
};

export default CourseLessonList;
