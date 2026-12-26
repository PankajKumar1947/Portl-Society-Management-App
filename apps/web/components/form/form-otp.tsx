"use client";

import { useRef } from "react";
import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormMessage, useFormField } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FormOtpProps {
  name: string;
  label?: string;
  length?: number;
  disabled?: boolean;
  className?: string;
}

export function FormOtp({
  name,
  label = "Verification code",
  length = 6,
  disabled,
  className,
}: FormOtpProps) {
  const { control } = useFormContext();
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  return (
    <FormItem className={cn("flex flex-col gap-2", className)}>
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormOtpField
            name={name}
            value={field.value ?? ""}
            onChange={field.onChange}
            disabled={disabled}
            label={label}
            length={length}
            inputRefs={inputs}
          />
        )}
      />
    </FormItem>
  );
}

type FormOtpFieldProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  label: string;
  length: number;
  inputRefs: React.RefObject<Array<HTMLInputElement | null>>;
};

function FormOtpField({
  name,
  value,
  onChange,
  disabled,
  label,
  length,
  inputRefs,
}: FormOtpFieldProps) {
  const { error, formItemId, formMessageId } = useFormField();
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  const updateDigit = (index: number, digit: string) => {
    const next = [...digits];
    next[index] = digit;
    onChange(next.join(""));
  };

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      updateDigit(index, "");
      return;
    }
    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, length);
      onChange(pasted);
      inputRefs.current[Math.min(pasted.length, length - 1)]?.focus();
      return;
    }
    updateDigit(index, cleaned);
    inputRefs.current[Math.min(index + 1, length - 1)]?.focus();
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        updateDigit(index, "");
      } else if (index > 0) {
        updateDigit(index - 1, "");
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }
    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
      return;
    }
    if (event.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    inputRefs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <>
      <FormLabel id={`${formItemId}-label`}>{label}</FormLabel>
      <div
        role="group"
        aria-labelledby={`${formItemId}-label`}
        className="flex items-center justify-between gap-2"
      >
        {digits.map((digit, index) => (
          <Input
            key={index}
            id={index === 0 ? formItemId : `${formItemId}-${index}`}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            name={`${name}-digit-${index}`}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            disabled={disabled}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-describedby={error ? formMessageId : undefined}
            aria-invalid={error ? true : undefined}
            onFocus={(event) => event.target.select()}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            className={cn(
              "h-12 w-full text-center text-lg font-semibold",
              error && "border-destructive",
            )}
          />
        ))}
      </div>
      <FormMessage />
    </>
  );
}
