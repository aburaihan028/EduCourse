import { EmailTemplate } from "@/components/EmailTemplate";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmails = async (emailInfo) => {
  if (!emailInfo) return null;

  const response = await Promise.allSettled(
    emailInfo.map(async (data) => {
      if (data.to && data.subject && data.message) {
        const sentInfo = await resend.emails.send({
          from: "onboarding@resend.dev",
          to: data.to,
          subject: data.subject,
          react: EmailTemplate({ message: data.message }),
        });
        return sentInfo;
      } else {
        const rejectedPromise = new Promise((reject) => {
          return reject(
            new Error(
              `Couldn't  send email , please check the ${JSON.stringify(data)}`,
            ),
          );
        });
        return rejectedPromise;
      }
    }),
  );
  return response;
};
