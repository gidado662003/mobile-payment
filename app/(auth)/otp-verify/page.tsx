"use client";
import React, { useState } from "react";
import ToggleWrapper from "@/components/ToggleWrapper";
import { OtpInput } from "@/components/auth/OtpInput";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleOtpComplete = async (value: string) => {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <ToggleWrapper>
          <div className="space-y-6">
            <header className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">OTP Verify</h1>
              <p className="text-muted-foreground">
                Enter the verification code we just sent to your email address.
              </p>
            </header>

            <div className="py-4 flex justify-center">
              <OtpInput onComplete={handleOtpComplete} disabled={isLoading} />
            </div>
            <Button
              variant="cyan"
              onClick={() => router.push("/otp-verify/success")}
              className="w-full"
            >
              Verify
            </Button>
          </div>
        </ToggleWrapper>
      </div>
    </div>
  );
}
