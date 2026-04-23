"use server";
import { headers } from "next/headers";
import { formatAmountForStripe } from "@/lib/stripe-halper";
import { stripe } from "@/lib/stripe";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getCoursesDetails } from "@/queries/courses";

const CURRENCY = "usd";
export async function createCheckOutSession(data) {
  const session = await auth();

  if (!session) {
    redirect("/login"); // আপনার লগইন রুটের পাথ দিন (যেমন: /login বা /api/auth/signin)
  }

  const ui_mode = "hosted";
  const headersList = await headers();
  const origin = headersList.get("origin");
  const courseId = data.get("courseId");

  // find by course
  const course = await getCoursesDetails(courseId);

  if (!course) {
    throw new Error(`Course not found`);
  }

  const courseName = course?.title;
  const coursePrice = course?.price;

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    submit_type: "auto",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CURRENCY,

          product_data: {
            name: courseName,
          },

          unit_amount: formatAmountForStripe(coursePrice, CURRENCY),
        },
      },
    ],

    ...(ui_mode === "hosted" && {
      success_url: `${origin}/enroll-success?session_id={CHECKOUT_SESSION_ID}&courseId=${courseId}`,

      cancel_url: `${origin}/courses`,
    }),

    ui_mode,
  });
  // client_secret: checkoutSession.client_secret,

  return {
    url: checkoutSession.url,
  };
}

export async function createPaymentIntent(data) {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: formatAmountForStripe(
      coursePrice,

      CURRENCY,
    ),

    automatic_payment_methods: { enabled: true },

    currency: CURRENCY,
  });

  return { client_secret: paymentIntent.client_secret };
}
