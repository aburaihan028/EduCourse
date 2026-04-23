import mongoose from "mongoose";
const { Schema } = mongoose;

const courseSchema = new Schema(
  {
    title: {
      required: true,
      type: String,
    },
    subtitle: {
      required: true,
      type: String,
    },
    description: {
      required: true,
      type: String,
    },
    thumbnail: {
      required: true,
      type: String,
    },
    modules: [{ type: Schema.Types.ObjectId, ref: "Module" }],
    price: {
      required: true,
      type: Number,
    },
    active: {
      required: true,
      type: Boolean,
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },

    instructor: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    quizzes: {
      required: false,
      type: Schema.Types.ObjectId,
    },

    testimonials: [
      {
        type: Schema.Types.ObjectId,
        ref: "Testimonial",
      },
    ],

    learning: {
      required: true,
      type: [String],
    },
    modifiedOn: {
      required: true,
      type: Date,
    },
  },
  { timestamps: true },
);

export const Course =
  mongoose.models.Course || mongoose.model("Course", courseSchema);
