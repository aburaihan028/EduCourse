import { replaceMongoIdInArray } from "@/lib/convertData";
import { Testimonial } from "@/models/testimonial.model";
import { dbConnect } from "@/service/mongo";

export const getTestimonialsForCourse = async (courseId) => {
  try {
    await dbConnect();
    const testimonials = await Testimonial.find({ courseId }).lean();

    return replaceMongoIdInArray(testimonials);
  } catch (error) {
    console.error("testimonial:", error);
    return [];
  }
};
