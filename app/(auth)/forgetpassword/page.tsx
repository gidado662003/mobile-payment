"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import ToggleWrapper from "@/components/ToggleWrapper";
export default function CreateNewPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <ToggleWrapper>
      <div className=" items-center justify-center bg-background p-4">
        <div className="w-full max-w-md space-y-6">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Forgot password?
            </h1>
            <p className="text-muted-foreground">
              Don't worry! It occurs. Please enter the email address connected
              with your account.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-3">
              <div>
                <Input
                  type={email}
                  name="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-10"
                  aria-label="Email address"
                  autoComplete="email"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              variant="cyan"
              disabled={isLoading}
              onClick={() => router.push("otp-verify")}
            >
              {isLoading ? "..." : "Send code"}
            </Button>

            <p className="text-sm text-center text-muted-foreground">
              Remember your password?{" "}
              <button
                type="button"
                className="text-primary hover:underline font-medium"
                onClick={() => console.log("Navigate to login")}
              >
                Log In
              </button>
            </p>
          </form>
        </div>
      </div>
    </ToggleWrapper>
  );
}
