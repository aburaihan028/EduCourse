import React from "react";

const CourseCardSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden border rounded-lg p-3 h-full">
      {/* Image skeleton */}
      <div className="w-full aspect-video bg-gray-200 rounded-md" />

      <div className="flex flex-col pt-2 space-y-2">
        {/* Title */}
        <div className="h-4 bg-gray-200 rounded w-3/4" />

        {/* Category */}
        <div className="h-3 bg-gray-200 rounded w-1/2" />

        {/* Chapters */}
        <div className="h-3 bg-gray-200 rounded w-1/3 mt-2" />

        {/* Bottom */}
        <div className="flex items-center justify-between mt-4">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-6 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
};

export default CourseCardSkeleton;
