"use client";

import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import type { SelectOption } from "./form-select";

interface FormMultiSelectProps {
  name: string;
  label: string;
  description?: string;
  options: readonly SelectOption[];
  className?: string;
  disabled?: boolean;
  required?: boolean;
  emptyText?: string;
}

export function FormMultiSelect({
  name,
  label,
  description,
  options,
  className,
  disabled,
  required = false,
  emptyText = "No options available.",
}: FormMultiSelectProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const selected: string[] = Array.isArray(field.value)
          ? (field.value as string[])
          : [];

        const toggle = (value: string, checked: boolean) => {
          const next = checked
            ? [...new Set([...selected, value])]
            : selected.filter((item) => item !== value);
          field.onChange(next);
        };

        return (
          <FormItem className={cn(className)}>
            <FormLabel>
              {label}
              {required ? <span className="text-destructive">*</span> : null}
            </FormLabel>
            <FormControl>
              <div
                className={cn(
                  "max-h-44 space-y-0.5 overflow-y-auto rounded-md border border-input p-2",
                  disabled && "cursor-not-allowed opacity-60",
                )}
              >
                {options.length === 0 ? (
                  <p className="px-1 py-2 text-sm text-muted-foreground">
                    {emptyText}
                  </p>
                ) : (
                  options.map((option) => {
                    const checked = selected.includes(option.value);
                    return (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center gap-2 rounded-sm px-1 py-1.5 text-sm hover:bg-accent"
                      >
                        <Checkbox
                          checked={checked}
                          disabled={disabled}
                          onCheckedChange={(value) => toggle(option.value, value)}
                        />
                        <span>{option.label}</span>
                      </label>
                    );
                  })
                )}
              </div>
            </FormControl>
            {description ? <FormDescription>{description}</FormDescription> : null}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
