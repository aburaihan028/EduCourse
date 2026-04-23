"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/app/actions";
import { useActionState, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function SignupForm({ role }) {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [state, formAction, pending] = useActionState(registerUser, null);

  const userRole =
    role === "student" || role === "instructor" ? role : "student";

  useEffect(() => {
    if (state?.success) {
      toast.success(state.success, { position: "top-right" });

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    }

    if (state?.error) {
      toast.error(state.error, { position: "top-right" });
    }
  }, [state, router]);

  return (
    <form action={formAction}>
      <input type="hidden" name="role" value={userRole} />
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="first_name">First name</Label>
            <Input
              id="first_name"
              name="first_name"
              placeholder="Max"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="last_name">Last name</Label>
            <Input
              id="last_name"
              name="last_name"
              placeholder="Robinson"
              required
            />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
          />
        </div>
        <div className="grid gap-2 relative">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type={showPass ? "text" : "password"}
            required
          />
          <span
            onClick={() => setShowPass(!showPass)}
            className="cursor-pointer absolute right-2 top-7"
          >
            {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>
        <div className="grid gap-2 relative">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type={showPass ? "text" : "password"}
            required
          />
          <span
            onClick={() => setShowPass(!showPass)}
            className="cursor-pointer absolute right-2 top-7"
          >
            {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>
        <Button className="w-full" disabled={pending}>
          {pending ? "Creating..." : "Create an account"}
        </Button>
      </div>
    </form>
  );
}
