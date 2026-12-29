"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, ClockIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface FormDatePickerProps {
  name: string;
  label: string;
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  includeTime?: boolean;
  className?: string;
}

function parseDateValue(value: unknown): Date | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return undefined;
}

export function FormDatePicker({
  name,
  label,
  placeholder = "Pick a date",
  description,
  required = false,
  disabled,
  includeTime = false,
  className,
}: FormDatePickerProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const selectedDate = parseDateValue(field.value);
        const timeValue = selectedDate ? format(selectedDate, "HH:mm") : "09:00";

        const handleDateSelect = (day: Date | undefined) => {
          if (!day) {
            field.onChange("");
            return;
          }
          if (!includeTime) {
            field.onChange(format(day, "yyyy-MM-dd"));
            setOpen(false);
            return;
          }
          const [hours, minutes] = timeValue.split(":").map(Number);
          const next = new Date(day);
          next.setHours(hours || 0, minutes || 0, 0, 0);
          field.onChange(next.toISOString());
        };

        const handleTimeChange = (nextTime: string) => {
          const base = selectedDate ? new Date(selectedDate) : new Date();
          const [hours, minutes] = nextTime.split(":").map(Number);
          base.setHours(hours || 0, minutes || 0, 0, 0);
          field.onChange(base.toISOString());
        };

        return (
          <FormItem className={cn("flex flex-col", className)}>
            <FormLabel>
              {label}
              {required ? <span className="text-destructive">*</span> : null}
            </FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
              <FormControl>
                <PopoverTrigger
                  disabled={disabled}
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      className={cn(
                        "h-9 w-full justify-between font-normal",
                        !selectedDate && "text-muted-foreground",
                      )}
                    />
                  }
                >
                  <span className="truncate">
                    {selectedDate
                      ? format(selectedDate, includeTime ? "PPP p" : "PPP")
                      : placeholder}
                  </span>
                  <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
                </PopoverTrigger>
              </FormControl>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                />
                {includeTime ? (
                  <div className="flex items-center gap-2 border-t border-border p-3">
                    <ClockIcon className="size-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Time</span>
                    <Input
                      type="time"
                      value={timeValue}
                      onChange={(event) => handleTimeChange(event.target.value)}
                      className="ml-auto w-32"
                    />
                  </div>
                ) : null}
              </PopoverContent>
            </Popover>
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
