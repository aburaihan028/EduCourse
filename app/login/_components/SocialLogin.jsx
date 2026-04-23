import { signIn } from "@/auth";
import Image from "next/image";

const SocialLogin = () => {
  return (
    <>
      {" "}
      {/* Google Button */}
      <form
        action={async () => {
          "use server";
          await signIn("google", { redirectTo: "/courses" });
        }}
        className="w-full mt-4 py-2 border-gray-600/30 border rounded-md flex items-center gap-2 justify-center hover:bg-gray-50 transition-colors"
      >
        <button
          type="submit"
          className="w-full flex items-center gap-x-2 justify-center cursor-pointer"
        >
          <Image
            className="w-6 h-6"
            src="/google.svg"
            alt="google"
            width={24}
            height={24}
          />
          <span className="text-xl font-medium">Google</span>
        </button>
      </form>
    </>
  );
};

export default SocialLogin;
