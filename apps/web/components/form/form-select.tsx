"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
};

interface FormSelectProps {
  name: string;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  formatValue?: (value: unknown) => string;
  parseValue?: (value: string) => unknown;
}

export function FormSelect({
  name,
  label,
  options,
  placeholder,
  description,
  required = false,
  disabled,
  className,
  formatValue,
  parseValue,
}: FormSelectProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const stringValue = formatValue
          ? formatValue(field.value)
          : (field.value ?? "");

        return (
          <FormItem className={cn(className)}>
            <FormLabel>
              {label}
              {required ? <span className="text-destructive">*</span> : null}
            </FormLabel>
            <Select<string>
              items={options}
              value={stringValue === "" ? null : stringValue}
              onValueChange={(value) => {
                if (value !== null) {
                  field.onChange(parseValue ? parseValue(value) : value);
                }
              }}
              disabled={disabled}
            >
              <FormControl>
                <SelectTrigger className="w-full data-[size=default]:h-9">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {description ? (
              <FormDescription>{description}</FormDescription>
            ) : null}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
