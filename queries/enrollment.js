import { replaceMongoIdInArray } from "@/lib/convertData";
import { Course } from "@/models/course.model";
import { Enrollment } from "@/models/enrollment.model";
import { dbConnect } from "@/service/mongo";

export const getEnrollmentsForCourse = async (courseId) => {
  try {
    await dbConnect();
    const enrollments = await Enrollment.find({ course: courseId }).lean();

    return replaceMongoIdInArray(enrollments);
  } catch (error) {
    console.error("enrollment:", error);
    return [];
  }
};

// user enrollment for all course
export async function getEnrollmentsForUser(userId) {
  try {
    await dbConnect();
    const enrollments = await Enrollment.find({ student: userId })
      .populate({
        path: "course",
        model: Course,
      })
      .lean();

    return replaceMongoIdInArray(enrollments);
  } catch (err) {
    throw new Error(err);
  }
}

export async function hasEnrollmentForCourse(courseId, studentId) {
  try {
    await dbConnect();
    const enrollment = await Enrollment.findOne({
      course: courseId,
      student: studentId,
    })
      .populate({
        path: "course",
        model: Course,
      })
      .lean();

    if (!enrollment) return false;

    return true;
  } catch (error) {
    throw new Error(error);
  }
}

// create database enrollment
export const enrollForCourse = async (courseId, userId, paymentMethod) => {
  const newEnrollment = {
    course: courseId,
    student: userId,
    method: paymentMethod,
    enrollment_date: Date.now(),
    status: "not-started",
  };

  try {
    await dbConnect();
    const response = await Enrollment.create(newEnrollment);
    return response;
  } catch (error) {
    console.log("enrollment:", error);
  }
};
