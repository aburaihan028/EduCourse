import { getCourseDetailsByInstructor } from "@/queries/courses";
import { MessageSquare, Presentation, Star, UsersRound } from "lucide-react";
import Image from "next/image";
import React from "react";

const CourseInstructor = async ({ course }) => {
  const intructor = course?.instructor;
  const fullName = `${intructor?.first_name} ${intructor?.last_name}`;

  const getCourseByInstructor = await getCourseDetailsByInstructor(
    intructor?._id.toString(),
  );

  return (
    <div className="bg-gray-50 rounded-md p-8">
      <div className="md:flex md:gap-x-5 mb-8">
        <div className="h-77.5 w-67.5 max-w-full  flex-none rounded mb-5 md:mb-0">
          <Image
            src="/categories/business.jpg"
            width={77.5}
            height={67.5}
            alt=""
            className="w-full h-full object-cover rounded"
          />
        </div>
        <div className="flex-1">
          <div className="max-w-75">
            <h4 className="text-[34px] font-bold leading-12.75">{fullName}</h4>
            <div className="text-gray-600 font-medium mb-6">
              {course?.designation}
            </div>
            <ul className="list space-y-4">
              <li className="flex items-center space-x-3">
                <Presentation className="text-gray-600" />
                <div>{getCourseByInstructor?.courses} Course(s)</div>
              </li>
              <li className="flex space-x-3">
                <UsersRound className="text-gray-600" />
                <div>{getCourseByInstructor?.enrollment} Student Learned</div>
              </li>
              <li className="flex space-x-3">
                <MessageSquare className="text-gray-600" />
                <div>{getCourseByInstructor?.reviews} Reviews</div>
              </li>
              <li className="flex space-x-3">
                <Star className="text-gray-600" />
                <div>{getCourseByInstructor?.rating} Average Rating</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="text-gray-600">{intructor?.bio}</p>
    </div>
  );
};

export default CourseInstructor;
