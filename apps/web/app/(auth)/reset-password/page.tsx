"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AuthLoading } from "../_components/auth-loading";
import { AuthShell } from "../_components/auth-shell";
import { ResetPasswordForm } from "../_components/reset-password-form";

function ResetPasswordHeading() {
  const email = useSearchParams().get("email");
  return (
    <>
      <p>Enter the 6-digit code sent to</p>
      <p className="font-semibold text-ink">
        {email ?? "Email address"}
      </p>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Reset password"
      subtitle={
        <Suspense fallback={null}>
          <ResetPasswordHeading />
        </Suspense>
      }
      backHref="/login"
    >
      <Suspense fallback={<AuthLoading />}>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
