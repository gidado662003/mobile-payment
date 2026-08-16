"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
}

export function OtpInput({
  length = 4,
  value: externalValue,
  onChange: externalOnChange,
  onComplete,
  disabled = false,
}: OtpInputProps) {
  const [internalValue, setInternalValue] = useState("");

  const value = externalValue !== undefined ? externalValue : internalValue;

  const handleChange = (newValue: string) => {
    if (externalOnChange) {
      externalOnChange(newValue);
    } else {
      setInternalValue(newValue);
    }

    if (onComplete && newValue.length === length) {
      onComplete(newValue);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <label className="text-sm font-medium text-foreground">
        {/* {placeholder} */}
      </label>
      <InputOTP
        maxLength={length}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={handleChange}
        disabled={disabled}
      >
        <InputOTPGroup>
          {Array.from({ length }).map((_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}
