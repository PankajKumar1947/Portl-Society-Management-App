"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { otpSchema, type OtpBody } from "@repo/schema";
import { useVerifyOtp } from "@repo/operations";
import { FormOtp } from "@/components/form";
import { useAuth } from "@/components/providers/auth-provider";
import { AuthSubmit } from "./auth-submit";
import { getHomeHrefForRole } from "@/lib/acl";
import { ResendCode } from "./resend-code";

export function VerifyForm({ email }: { email: string }) {
  const router = useRouter();
  const { signIn } = useAuth();
  const { mutate: verifyOtp, isPending } = useVerifyOtp();

  const methods = useForm<OtpBody>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  const onSubmit = (data: OtpBody) => {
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
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormOtp name="otp" disabled={isPending} />

        <ResendCode email={email} />

        <AuthSubmit pending={isPending} pendingLabel="Verifying...">
          Verify & continue
        </AuthSubmit>
      </form>
    </FormProvider>
  );
}
