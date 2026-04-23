import Link from "next/link";
import { SignupForm } from "../_components/signupForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
const RegisterPage = async ({ params }) => {
  const { role } = await params;
  return (
    <div className="w-full flex-col h-screen flex items-center justify-center">
      <div className="container">
        <Card className="mx-auto max-w-sm">
          <CardHeader>
            <CardTitle className="text-xl">Sign Up</CardTitle>
            <CardDescription>
              Enter your information to create an account
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* signup Form */}
            <SignupForm role={role} />
            {/* signup footer */}
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
export default RegisterPage;
