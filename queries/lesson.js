import { replaceMongoIdInObject } from "@/lib/convertData";
import { Lesson } from "@/models/lesson.model";
import { dbConnect } from "@/service/mongo";

export const getLesson = async (lessonId) => {
  try {
    await dbConnect();
    const lesson = await Lesson.findById(lessonId).lean();

    return replaceMongoIdInObject(lesson);
  } catch (error) {
    console.error("testimonial:", error);
    return [];
  }
};
