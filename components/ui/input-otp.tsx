"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";

import { cn } from "@/lib/utils";
import { MinusIcon } from "lucide-react";

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "flex items-center gap-3 has-disabled:opacity-50",
        containerClassName,
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-14 items-center justify-center rounded-xl border-2 border-input text-xl font-semibold transition-all outline-none",
        "bg-background",
        "focus-visible:outline-none",
        // Active state with cyan theme
        "data-[active=true]:border-[#3DD3E1] data-[active=true]:ring-4 data-[active=true]:ring-[#3DD3E1]/20 data-[active=true]:shadow-md data-[active=true]:scale-105",
        // Error state
        "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
        // Hover state
        "hover:border-[#3DD3E1]/50 hover:shadow-sm",
        // Disabled state
        "disabled:opacity-50 disabled:cursor-not-allowed",
        // Dark mode
        "dark:bg-input/30 dark:data-[active=true]:border-[#3DD3E1]",
        className,
      )}
      {...props}
    >
      {char || <span className="text-muted-foreground/20">_</span>}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-0.5 animate-caret-blink bg-[#3DD3E1] duration-1000" />
        </div>
      )}
    </div>
  );
}

function InputOTPSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn(
        "flex items-center justify-center text-muted-foreground px-1",
        className,
      )}
      role="separator"
      {...props}
    >
      <MinusIcon className="h-5 w-5" />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
