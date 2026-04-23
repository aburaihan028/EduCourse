import { Category } from "@/models/category.model";
import { Module } from "@/models/module.model";
import { Testimonial } from "@/models/testimonial.model";
import { User } from "@/models/user.model";
import { Course } from "@/models/course.model";
import { dbConnect } from "@/service/mongo";
import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/lib/convertData";
import { getEnrollmentsForCourse } from "./enrollment";
import { getTestimonialsForCourse } from "./testimonial";

export const getCoursesList = async (query, category, sort) => {
  try {
    await dbConnect();

    // 🔍 filter object
    let filter = {};

    // search by title
    if (query) {
      filter.title = { $regex: query, $options: "i" };
    }

    // filter by category (slug or value)
    // if (category) {
    //   // Find categories matching the slug (supports comma-separated if needed later)
    //   const categoryIds = await Category.find({
    //     title: { $in: category.split(",") },
    //   }).lean();

    //   if (categoryIds.length > 0) {
    //     filter.category = { $in: categoryIds.map((c) => c._id) };
    //   }
    // }

    // 🔃 sort logic

    let sortOption = {};
    if (sort === "price-asc") {
      sortOption.price = 1; // Low to High
    } else if (sort === "price-desc") {
      sortOption.price = -1; // High to Low
    } else {
      sortOption.createdAt = -1; // Default: Latest courses
    }

    // Category filter
    if (category) {
      let categoriesArray;

      // চেক করা হচ্ছে ডাটা কি অলরেডি অ্যারে নাকি স্ট্রিং
      if (Array.isArray(category)) {
        categoriesArray = category;
      } else {
        // যদি স্ট্রিং হয় (যেমন: "design,marketing"), তবে স্প্লিট করবে
        // আর যদি সিঙ্গেল স্ট্রিং হয় (যেমন: "design"), তবে সেটাকে অ্যারেতে ভরবে
        categoriesArray = category.includes(",")
          ? category.split(",")
          : [category];
      }

      // ক্যাটাগরি ID গুলো খুঁজে বের করা
      const categoryDocs = await Category.find({
        title: { $in: categoriesArray.map((c) => new RegExp(c, "i")) },
      }).lean();

      if (categoryDocs.length > 0) {
        filter.category = { $in: categoryDocs.map((c) => c._id) };
      }
    }

    // ৩. প্রাইস ফিল্টার (Free vs Paid)
    // if (price) {
    //   const priceOptions = price.split(",");

    //   if (priceOptions.length === 1) {
    //     if (priceOptions.includes("free")) {
    //       filter.price = 0;
    //     } else if (priceOptions.includes("paid")) {
    //       filter.price = { $gt: 0 };
    //     }
    //   }
    //   // নোট: যদি 'free' এবং 'paid' দুইটাই সিলেক্ট থাকে, তবে filter.price দেওয়ার দরকার নেই।
    // }

    const courses = await Course.find(filter)
      .select([
        "title",
        "subtitle",
        "thumbnail",
        "modules",
        "price",
        "category",
        "instructor",
      ])
      .populate("category")
      .populate("instructor")
      .populate("testimonials")
      .populate("modules")
      .sort(sortOption)
      .lean();

    return replaceMongoIdInArray(courses) || [];
  } catch (error) {
    console.log("db error:", error);
    return [];
  }
};

export const getCoursesDetails = async (id) => {
  try {
    await dbConnect();
    const course = await Course.findById(id)
      .populate("category")
      .populate("instructor")
      .populate({
        path: "testimonials",
        model: Testimonial,
        populate: {
          path: "userId",
          model: User,
          // select: "name email",
        },
      })
      .populate("modules")
      .lean();
    return replaceMongoIdInObject(course);
  } catch (error) {
    console.log("course Details:", error);
  }
};

export const getCourseDetailsByInstructor = async (instructorId) => {
  try {
    await dbConnect();
    const courses = await Course.find({ instructor: instructorId }).lean();

    // total course enrollment ===
    const courseEnrollment = await Promise.all(
      courses.map(async (course) => {
        const enrollment = await getEnrollmentsForCourse(
          course?._id.toString(),
        );
        return enrollment;
      }),
    );

    const groupedByCourses = Object.groupBy(
      courseEnrollment.flat(),
      ({ course }) => course,
    );

    const totalRevenue = courses.reduce((acc, course) => {
      const enrollments = groupedByCourses[course._id] || [];

      return acc + enrollments.length * course.price;
    }, 0);

    // 🔥 flat + length
    // const totalEnrollment = courseEnrollment.flat().length; or
    const totalEnrollment = courseEnrollment.reduce((item, currentValue) => {
      return item + currentValue.length;
    }, 0);

    // total testimonials ===
    const testimonials = await Promise.all(
      courses.map(async (course) => {
        const testimonial = await getTestimonialsForCourse(
          course?._id.toString(),
        );
        return testimonial;
      }),
    );
    const totalTestimonials = testimonials.flat();
    const avgRating =
      totalTestimonials.reduce((acc, obj) => {
        return acc + obj.rating;
      }, 0) / totalTestimonials.length;

    return {
      courses: courses.length,
      enrollment: totalEnrollment,
      reviews: totalTestimonials.length,
      rating: avgRating.toFixed(2),
      revenue: totalRevenue,
    };
  } catch (error) {
    console.error("instructo:", error);
  }
};
