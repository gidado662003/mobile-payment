import React from "react";
import { Button } from "./ui/button";
import { FaArrowLeft } from "react-icons/fa";

interface ToggleWrapperProps {
  children: React.ReactNode;
}

function ToggleWrapper({ children }: ToggleWrapperProps) {
  return (
    <div className="min-h-screen bg-background">
      <Button
        variant="ghost"
        onClick={() => console.log("Go back")}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors m-4"
      >
        <FaArrowLeft className="h-4 w-4" />
      </Button>
      <div className="flex items-center justify-center p-4">{children}</div>
    </div>
  );
}

export default ToggleWrapper;
