"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { MdCheckCircle } from "react-icons/md";

export default function PasswordChangesSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm space-y-6 text-center">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
            <MdCheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Password Changed!</h1>
          <p className="text-sm text-muted-foreground">
            Your password has been changed successfully.
          </p>
        </div>

        <Button className="w-full" variant="cyan">
          Back to Log In
        </Button>
      </div>
    </div>
  );
}
