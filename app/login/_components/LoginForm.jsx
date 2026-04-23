"use client";
import { loginUser } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useActionState } from "react";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginUser, null);

  return (
    <form action={formAction} className="grid gap-4">
      {/* Error Message Display */}
      {state?.error && (
        <div className="bg-red-100 p-2 text-red-600 text-sm rounded">
          {state.error}
        </div>
      )}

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
      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link href="#" className="ml-auto inline-block text-sm underline">
            Forgot your password?
          </Link>
        </div>
        <Input id="password" name="password" type="password" required />
      </div>
      <Button
        type="submit"
        className="w-full cursor-pointer"
        disabled={pending}
      >
        {pending ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
