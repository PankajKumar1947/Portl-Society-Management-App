"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { otpSchema, type OtpBody } from "@repo/schema";
import { useVerifyOtp } from "@repo/operations";
import { OtpInput } from "./otp-input";
import { ResendCode } from "./resend-code";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { getHomeHrefForRole } from "@/lib/acl";

export function VerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { signIn } = useAuth();
  const { mutate: verifyOtp, isPending } = useVerifyOtp();

  const { control, handleSubmit } = useForm<OtpBody>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  const onSubmit = (data: OtpBody) => {
    if (!email) return;
    verifyOtp(
      { email, otp: data.otp },
      {
        onSuccess: async (res) => {
          const profile = await signIn(
            res.accessToken,
            res.refreshToken,
            res.isSocietyCreated,
          );
          if (!profile) return;
          router.replace(
            res.isSocietyCreated
              ? getHomeHrefForRole(profile.role)
              : "/onboarding/setup-society",
          );
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      {!email ? (
        <p role="alert" className="text-sm text-destructive">
          {"Email not found. Please go back and try again."}
        </p>
      ) : null}

      <Controller
        control={control}
        name="otp"
        render={({ field, fieldState }) => (
          <OtpInput
            id="verify-otp"
            value={field.value ?? ""}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <ResendCode email={email} />

      <Button type="submit" size="lg" disabled={isPending || !email} className="w-full">
        {isPending ? "Verifying..." : "Verify & continue"}
      </Button>
    </form>
  );
}
