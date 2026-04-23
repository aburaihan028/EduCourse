import { Accordion } from "@/components/ui/accordion";
import {
  BookCheck,
  Clock10,
  FileQuestion,
  NotepadText,
  Radio,
  StickyNote,
  Tv,
  Video,
} from "lucide-react";
import CourseModulList from "./module/CourseModulList";

const CourseCurriculum = ({ course }) => {
  const totalDuration = course?.modules.reduce((acc, obj) => {
    return acc + obj.duration;
  }, 0);

  const defaultOpenModules = course?.modules.map(
    (module) => `item-${module._id}`,
  );
  return (
    <>
      <div className="flex gap-x-5 items-center justify-center flex-wrap mt-4 mb-6 text-gray-600 text-sm">
        <span className="flex items-center gap-1.5">
          <BookCheck className="w-4 h-4" />
          {course?.modules.length} Chapters
        </span>
        <span className="flex items-center gap-1.5">
          <Clock10 className="w-4 h-4" />
          {totalDuration}+ Hours
        </span>
        <span className="flex items-center gap-1.5">
          <Radio className="w-4 h-4" />4 Live Class
        </span>
      </div>
      {/* contents */}
      <Accordion
        defaultValue={defaultOpenModules}
        type="multiple"
        className={"w-full"}
      >
        {course?.modules &&
          course?.modules.map((module) => (
            <CourseModulList key={module._id} module={module} />
          ))}
      </Accordion>
      {/* contents end */}
    </>
  );
};

export default CourseCurriculum;
