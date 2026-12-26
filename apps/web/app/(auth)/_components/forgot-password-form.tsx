"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordRequestSchema,
  type ForgotPasswordRequestBody,
} from "@repo/schema";
import { useForgotPassword } from "@repo/operations";
import { FormField } from "./form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm() {
  const router = useRouter();
  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordRequestBody>({
    resolver: zodResolver(forgotPasswordRequestSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotPasswordRequestBody) => {
    forgotPassword(data, {
      onSuccess: () => {
        router.push(`/reset-password?email=${encodeURIComponent(data.email)}`);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField
        id="forgot-email"
        label="Email address"
        error={errors.email?.message}
      >
        <Input
          id="forgot-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "forgot-email-error" : undefined}
          {...register("email")}
        />
      </FormField>

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending
          ? "Sending code..."
          : "Send reset code"}
      </Button>
    </form>
  );
}
