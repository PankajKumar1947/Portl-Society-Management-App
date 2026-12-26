"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useResendOtp } from "@repo/operations";
import { Button } from "@/components/ui/button";

type ResendCodeProps = {
  email: string | null;
};

export function ResendCode({ email }: ResendCodeProps) {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const { mutate: resendOtp, isPending } = useResendOtp();

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((current) => current - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  if (secondsLeft > 0) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        {`Resend code in 00:${String(secondsLeft).padStart(2, "0")}`}
      </p>
    );
  }

  return (
    <div className="flex justify-center">
      <Button
        type="button"
        variant="link"
        disabled={isPending || !email}
        onClick={() => {
          if (!email) return;
          resendOtp(
            { email },
            {
              onSuccess: () => {
                setSecondsLeft(60);
                toast.success("A new code has been sent to your email.");
              },
            },
          );
        }}
      >
        {isPending
          ? "Sending code..."
          : "Resend code"}
      </Button>
    </div>
  );
}
