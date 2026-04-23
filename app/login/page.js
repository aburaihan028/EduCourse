import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "./_components/LoginForm";
import Link from "next/link";
import SocialLogin from "./_components/SocialLogin";

const LoginPage = () => {
  return (
    <div className="w-full flex-col h-screen flex items-center justify-center">
      <div className="container">
        <Card className="mx-auto max-w-sm w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
            <div className="mt-4 text-center text-sm text-gray-500">
              Don&apos;t have an account?
              <br />
              Register as{" "}
              <Link
                href="register/student"
                className="underline hover:text-fuchsia-700"
              >
                Student
              </Link>{" "}
              or{" "}
              <Link
                href="register/instructor"
                className="underline hover:text-fuchsia-700"
              >
                Instructor
              </Link>
            </div>
            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>
            <SocialLogin />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
export default LoginPage;
