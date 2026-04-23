import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/lwsLogo.jpg";

import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { BadgeCheckIcon, BookOpen, GraduationCap } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

import { auth } from "@/auth";
import Logout from "@/app/login/_components/Logout";
import { redirect } from "next/navigation";

const MainNav = async ({ navLinks }) => {
  const session = await auth();
  if (session?.error === "RefreshTokenError") {
    redirect("/login");
  }

  return (
    <nav className="w-full flex items-center justify-between">
      {/* Left */}
      <div className="flex items-center gap-x-8 lg:gap-x-12">
        <Link href="/" className="flex items-center">
          <Image
            src={Logo}
            alt="Logo"
            width={65}
            height={20}
            className="object-contain w-full h-full"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-x-6 text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-sm font-medium hover:text-black transition"
            >
              {link.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="hidden lg:flex items-center gap-3">
        {!session?.user ? (
          <>
            <Link
              href="/login"
              className={cn(buttonVariants({ size: "lg" }), "px-4")}
            >
              Login
            </Link>

            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="lg">
                  Register
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56 mt-3">
                <DropdownMenuItem asChild>
                  <Link href="/register/student">Student</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/register/instructor">Instructor</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
            {/* Avatar */}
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
                      {session.user.name?.[0] || "U"}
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
                    <Link href="/certificate">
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
          </>
        )}
      </div>
    </nav>
  );
};

export default MainNav;
