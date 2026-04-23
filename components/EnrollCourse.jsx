"use client";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { createCheckOutSession } from "@/app/actions/stripe";

export const EnrollCourse = ({ asLink, courseId }) => {
  const formAction = async (data) => {
    try {
      const res = await createCheckOutSession(data);
      if (res?.url) {
        window.location.assign(res.url);
      }
    } catch (error) {
      // এখানে এরর হ্যান্ডেল করতে পারেন, যদিও redirect সার্ভার থেকেই কাজ করবে
      console.error("Enrollment failed", error);
    }
  };
  return (
    <>
      <form action={formAction}>
        <input type="hidden" name="courseId" value={courseId} />

        {asLink ? (
          <Button
            type="submit"
            variant="ghost"
            className="text-xs text-sky-700 h-7 gap-1"
          >
            Enroll
            <ArrowRight className="w-3" />
          </Button>
        ) : (
          <Button
            type="submit"
            className={cn(
              buttonVariants({ size: "lg", className: "py-6 cursor-pointer" }),
            )}
          >
            Enroll Now
          </Button>
        )}
      </form>
    </>
  );
};
