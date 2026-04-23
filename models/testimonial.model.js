import mongoose, { Schema } from "mongoose";

const testimonialSchema = new Schema(
  {
    content: {
      required: true,
      type: String,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: "Course",
    },
    rating: {
      required: true,
      type: Number,
    },
  },
  { timestamps: true },
);

export const Testimonial =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", testimonialSchema);
