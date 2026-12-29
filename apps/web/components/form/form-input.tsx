"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FormInputProps
  extends Omit<React.ComponentProps<typeof Input>, "name" | "type"> {
  name: string;
  label: string;
  description?: string;
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
  startIcon?: React.ReactNode;
}

export function FormInput({
  name,
  label,
  placeholder,
  description,
  type = "text",
  className,
  required = false,
  startIcon,
  ...props
}: FormInputProps) {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;
  const toggleLabel = showPassword ? "Hide password" : "Show password";

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label}
            {required ? <span className="text-destructive">*</span> : null}
          </FormLabel>
          <div className="relative">
            {startIcon ? (
              <div className="pointer-events-none absolute top-1/2 left-3 z-10 flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground [&_svg]:size-4">
                {startIcon}
              </div>
            ) : null}
            <FormControl>
              <Input
                placeholder={placeholder}
                type={inputType}
                {...field}
                value={field.value ?? ""}
                onChange={(event) => {
                  if (type === "number") {
                    const raw = event.target.value;
                    field.onChange(raw === "" ? undefined : Number(raw));
                    return;
                  }
                  field.onChange(event);
                }}
                {...props}
                className={cn(
                  "h-9",
                  startIcon && "pl-9",
                  isPassword && "pr-10",
                  className,
                )}
              />
            </FormControl>
            {isPassword ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={toggleLabel}
                onClick={() => setShowPassword((current) => !current)}
                tabIndex={-1}
                className="absolute top-1/2 right-0.5 -translate-y-1/2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
                <span className="sr-only">{toggleLabel}</span>
              </Button>
            ) : null}
          </div>
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
