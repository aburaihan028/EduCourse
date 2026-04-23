import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { sendEmails } from "@/lib/resend_Email";
import { stripe } from "@/lib/stripe";
import { getCoursesDetails } from "@/queries/courses";
import { enrollForCourse } from "@/queries/enrollment";
import { getUserByEmail } from "@/queries/user";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

const Success = async ({ searchParams }) => {
  const session = await auth();
  const { session_id, courseId } = await searchParams;

  // console.log(`session_id: ${session_id} `, `courseId: ${courseId}`);
  if (!session_id) {
    throw new Error("Please provide a valid session id that starts with cs_");
  }

  if (!session?.user?.email) {
    redirect("/");
  }

  const course = await getCoursesDetails(courseId);
  const loggedInUser = await getUserByEmail(session?.user?.email);

  const { status } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  console.log(loggedInUser);

  // Customer Info
  const studentName = `${loggedInUser?.first_name} ${loggedInUser?.last_name}`;
  const studentEmail = loggedInUser?.email;
  const productName = course?.title;

  if (status === "complete") {
    // update db(Enrollment collection)
    const enrolled = await enrollForCourse(
      course?.id,
      loggedInUser?.id,
      "stripe",
    );

    // send email ot the instructor, student and the person
    // who paid
    const instructorName = `${course?.instructor?.first_name} ${course?.instructor?.last_name}`;
    const instructorEmail = course?.instructor?.email;
    const emailsToSend = [
      {
        to: instructorEmail,
        subject: `New Enrollment for ${productName}.`,
        message: `Congratulations, ${instructorName}. A new student, ${studentName} has enrolled to your course ${productName} just now. Please check the instructor dashboard and give a high-five to your new student.`,
      },
      {
        to: studentEmail,
        subject: `Enrollment Success for ${productName}`,
        message: `Hey ${studentName} You have successfully enrolled for the course ${productName}`,
      },
    ];
    const emailSentResponse = await sendEmails(emailsToSend);
    console.log(emailSentResponse);
  }

  return (
    <div className="h-full w-full flex-1 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6 max-w-150 text-center">
        {status === "complete" && (
          <>
            <CircleCheck className="w-32 h-32 bg-success rounded-full p-0 text-white" />
            <h1 className="text-xl md:text-2xl lg:text-3xl">
              Congratulations!, <strong>{studentName}</strong> You Enrollment
              was Successful for <strong>{productName}</strong>
            </h1>
          </>
        )}

        <div className="flex items-center gap-3">
          <Button asChild size="sm">
            <Link href="/courses">Browse Courses</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/think-in-a-redux-way/introduction">Play Course</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Success;
