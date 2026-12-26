"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AuthLoading } from "../_components/auth-loading";
import { AuthShell } from "../_components/auth-shell";
import { VerifyForm } from "../_components/verify-form";

function VerifyHeading() {
  const email = useSearchParams().get("email");
  return (
    <>
      <p>We&apos;ve sent a 6-digit code to</p>
      <p className="font-semibold text-ink">
        {email ?? "Email address"}
      </p>
    </>
  );
}

export default function VerifyPage() {
  return (
    <AuthShell
      title="Verify your email"
      subtitle={
        <Suspense fallback={null}>
          <VerifyHeading />
        </Suspense>
      }
      backHref="/login"
    >
      <Suspense fallback={<AuthLoading />}>
        <VerifyForm />
      </Suspense>
    </AuthShell>
  );
}
