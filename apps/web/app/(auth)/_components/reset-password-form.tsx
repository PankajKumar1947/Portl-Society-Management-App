"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordBody } from "@repo/schema";
import { useResetPassword } from "@repo/operations";
import { FormField } from "./form-field";
import { OtpInput } from "./otp-input";
import { PasswordInput } from "./password-input";
import { ResendCode } from "./resend-code";
import { Button } from "@/components/ui/button";

export function ResetPasswordForm() {
  const router = useRouter();
  const email = useSearchParams().get("email");
  const { mutate: resetPassword, isPending } = useResetPassword();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordBody>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: email ?? "",
      otp: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: ResetPasswordBody) => {
    resetPassword(
      { ...data, email: email ?? data.email },
      {
        onSuccess: () => {
          toast.success("Your password has been reset. You can now log in.");
          router.replace("/login");
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <Controller
        control={control}
        name="otp"
        render={({ field, fieldState }) => (
          <OtpInput
            id="reset-otp"
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <ResendCode email={email} />

      <FormField
        id="reset-password"
        label="New password"
        error={errors.password?.message}
      >
        <PasswordInput
          id="reset-password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? "reset-password-error" : undefined}
          {...register("password")}
        />
      </FormField>

      <FormField
        id="reset-confirm-password"
        label="Confirm password"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="reset-confirm-password"
          autoComplete="new-password"
          placeholder="Confirm your new password"
          aria-invalid={errors.confirmPassword ? true : undefined}
          aria-describedby={
            errors.confirmPassword ? "reset-confirm-password-error" : undefined
          }
          {...register("confirmPassword")}
        />
      </FormField>

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending
          ? "Resetting password..."
          : "Reset password"}
      </Button>
    </form>
  );
}
