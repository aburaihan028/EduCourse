import { LogOutIcon } from "lucide-react";
import { signOut } from "@/auth";

const Logout = () => {
  const handleSignOut = async () => {
    "use server";
    await signOut({ redirectTo: "/" });
  };
  return (
    <form action={handleSignOut} className="w-full">
      <button type="submit" className="w-full flex items-center gap-2">
        <LogOutIcon className="mr-2 h-4 w-4" />
        Sign Out
      </button>
    </form>
  );
};

export default Logout;
