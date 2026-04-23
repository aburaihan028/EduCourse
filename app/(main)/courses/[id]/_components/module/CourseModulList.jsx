import {
  FileQuestion,
  NotepadText,
  Radio,
  StickyNote,
  Tv,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CourseLessonList from "./CourseLessonList";

const CourseModulList = async ({ module }) => {
  return (
    <>
      <AccordionItem value={`item-${module._id}`}>
        <AccordionTrigger>{module?.title}</AccordionTrigger>
        <AccordionContent>
          <div className="pb-2">
            {/* header */}
            <div className="flex gap-x-5 items-center text-gray-600 text-sm pt-3.5">
              <span className="flex items-center gap-x-1.5">
                <Video className="w-4 h-4" />
                {module?.lessonIds.length} Lessons
              </span>
              {/* <span className="flex items-center gap-1.5">
              <NotepadText className="w-4 h-4" />
              10 Notes
            </span>
            <span className="flex items-center gap-1.5">
              <FileQuestion className="w-4 h-4" />
              10 Quiz
            </span>
            <span className="flex items-center gap-1.5">
              <Radio className="w-4 h-4" />1 Live Class
            </span> */}
            </div>
            {/* header ends */}

            <div className="flex flex-col gap-y-3 mt-6">
              {/* item */}
              {module?.lessonIds &&
                module?.lessonIds.map((lessonId) => (
                  <CourseLessonList key={lessonId} lessonId={lessonId} />
                ))}

              {/* item ends */}
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </>
  );
};

export default CourseModulList;
