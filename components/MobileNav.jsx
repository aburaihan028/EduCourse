import Link from "next/link";
import Logout from "@/app/login/_components/Logout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { BadgeCheckIcon, BookOpen, GraduationCap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { auth } from "@/auth";
import NavToggle from "./NavToggle";

const MobileNav = async ({ items }) => {
  const session = await auth();
  if (session?.error === "RefreshTokenError") {
    redirect("/login");
  }

  return (
    <div className="lg:hidden flex items-center gap-x-3">
      {/* Avatar */}
      {session && (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full cursor-pointer"
            >
              <Avatar>
                <AvatarImage src={session.user.image || ""} />
                <AvatarFallback>
                  {session.user.first_name?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 mt-3">
            <DropdownMenuGroup>
              <DropdownMenuItem asChild className={"cursor-pointer"}>
                <Link href="/account">
                  <BadgeCheckIcon className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild className={"cursor-pointer"}>
                <Link href="/account/enrolled-courses">
                  <BookOpen className="mr-2 h-4 w-4" />
                  My Courses
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild className={"cursor-pointer"}>
                <Link href="#">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Certificates
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
              <Logout />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      <NavToggle>
        <div className="bg-white rounded-lg shadow-xl p-6 border border-gray-200">
          {/* মেনু আইটেম */}
          <nav className={`flex flex-col gap-y-4 ${!session && "mb-8"}`}>
            {items.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="text-base font-medium text-gray-700 hover:text-black transition-colors"
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {!session && (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-6 py-2 bg-[#121826] text-white rounded-md font-semibold text-sm hover:bg-black transition-all"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 border border-gray-300 rounded-md font-semibold text-sm hover:bg-gray-50 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </NavToggle>
    </div>
  );
};

export default MobileNav;
