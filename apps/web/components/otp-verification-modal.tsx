"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useResendOtp, useVerifyResidentOtp } from "@repo/operations";
import { otpSchema, type OtpBody } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormOtp } from "@/components/form";
import { Button } from "@/components/ui/button";

export function OtpVerificationModal({
  open,
  email,
  title = "Verify Email",
  onSuccess,
  onOpenChange,
}: {
  open: boolean;
  email: string;
  title?: string;
  onSuccess: () => void;
  onOpenChange: (open: boolean) => void;
}) {
  const [countdown, setCountdown] = useState(60);
  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyResidentOtp();
  const { mutate: resendOtp, isPending: isResending } = useResendOtp();

  const methods = useForm<OtpBody>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  useEffect(() => {
    if (!open) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setCountdown(60);
      methods.reset({ otp: "" });
    }
    onOpenChange(nextOpen);
  };

  const onSubmit = (data: OtpBody) => {
    verifyOtp(
      { email, otp: data.otp },
      {
        onSuccess: () => {
          toast.success("Email verified.");
          methods.reset({ otp: "" });
          onSuccess();
        },
      },
    );
  };

  const handleResend = () => {
    if (countdown > 0 || !email) return;
    resendOtp(
      { email },
      {
        onSuccess: () => {
          setCountdown(60);
          toast.success("Verification code resent.");
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={handleOpenChange}
      title={title}
      description={`Enter the 6-digit verification code sent to ${email}.`}
      size="sm"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <FormOtp name="otp" label="Verification code" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {countdown > 0
                ? `Resend available in ${countdown}s`
                : "Didn't receive a code?"}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={countdown > 0 || isResending}
              onClick={handleResend}
            >
              {isResending ? "Sending..." : "Resend code"}
            </Button>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isVerifying}>
              {isVerifying ? "Verifying..." : "Verify"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
