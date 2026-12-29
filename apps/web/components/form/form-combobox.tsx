"use client";

import { useState } from "react";
import { useFormContext, type ControllerRenderProps } from "react-hook-form";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useFormField,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { SelectOption } from "./form-select";

interface FormComboboxProps {
  name: string;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export function FormCombobox({
  name,
  label,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search...",
  emptyText = "No options found.",
  description,
  required = false,
  disabled,
  className,
}: FormComboboxProps) {
  const { control } = useFormContext();

  return (
    <FormItem className={cn(className)}>
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <ComboboxField
            field={field}
            label={label}
            options={options}
            placeholder={placeholder}
            searchPlaceholder={searchPlaceholder}
            emptyText={emptyText}
            description={description}
            required={required}
            disabled={disabled}
          />
        )}
      />
    </FormItem>
  );
}

type ComboboxFieldProps = Omit<FormComboboxProps, "name"> & {
  field: ControllerRenderProps;
};

function ComboboxField({
  field,
  label,
  options,
  placeholder,
  searchPlaceholder,
  emptyText,
  description,
  required,
  disabled,
  className,
}: ComboboxFieldProps) {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === field.value);

  return (
    <>
      <FormLabel>
        {label}
        {required ? <span className="text-destructive">*</span> : null}
      </FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={formItemId}
          aria-describedby={
            error
              ? `${formDescriptionId} ${formMessageId}`
              : formDescriptionId
          }
          aria-invalid={error ? true : undefined}
          disabled={disabled}
          render={
            <Button
              type="button"
              variant="outline"
              role="combobox"
              className="h-9 w-full justify-between font-normal"
            />
          }
        >
          <span className={cn(!selected && "text-muted-foreground")}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronsUpDown className="size-4 opacity-50" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-(--anchor-width) p-0">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={`${option.label} ${option.value}`}
                    onSelect={() => {
                      field.onChange(option.value);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "size-4",
                        field.value === option.value
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {description ? <FormDescription>{description}</FormDescription> : null}
      <FormMessage />
    </>
  );
}
