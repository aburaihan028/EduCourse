import { auth } from "@/auth";
import { EnrollCourse } from "@/components/EnrollCourse";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { hasEnrollmentForCourse } from "@/queries/enrollment";
import { getUserByEmail } from "@/queries/user";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

const CourseDetailsIntro = async ({ course }) => {
  const session = await auth();
  if (!session) redirect("/login");
  const loggedInUser = await getUserByEmail(session?.user?.email);

  const hasEnrollment = await hasEnrollmentForCourse(
    course?.id,
    loggedInUser.id,
  );

  return (
    <div className="grainy">
      <section className="pt-12 sm:pt-16">
        <div className="px-4 md:px-10 lg:px-20 xl:px-32">
          <div className=" flex flex-col items-center">
            <h1 className="text-base md:text-lg lg:text-xl  text-gray-600 font-bold">
              {course?.title}
            </h1>
            <p className="mt-5 text-center md:max-w-md lg:max-w-3xl  text-2xl font-bold leading-tight text-gray-900 sm:leading-tight sm:text-4xl lg:text-6xl lg:leading-tight font-pj">
              <span className="relative inline-flex sm:inline">
                <span className="bg-linear-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] blur-lg filter opacity-30 w-full h-full absolute inset-0"></span>
                <span className="relative">{course?.subtitle}</span>
              </span>
            </p>

            <div className="mt-6 flex items-center justify-center flex-wrap gap-3">
              {hasEnrollment ? (
                <Link href="" className={cn(buttonVariants({ size: "lg" }))}>
                  Access Course
                </Link>
              ) : (
                <EnrollCourse courseId={course?.id} />
              )}
              <Link
                href=""
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "py-6",
                  }),
                )}
              >
                See Intro
              </Link>
            </div>
          </div>

          <div className="pb-12 mt-10">
            <div className="flex justify-center">
              <div className="flex justify-center">
                <Image
                  src={`/courses/${course?.thumbnail}`}
                  alt={course?.thumbnail}
                  width={768}
                  height={463}
                  className="rounded-2xl shadow-2xl w-auto h-auto"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetailsIntro;
