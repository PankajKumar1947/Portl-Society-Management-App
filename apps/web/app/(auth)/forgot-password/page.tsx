"use client";

import Link from "next/link";
import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { ForgotPasswordForm } from "../_components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password?"
      subtitle="Enter your registered email address and we'll send you a code to reset your password."
      backHref="/login"
      footer={
        <p>
          {"Remember your password?"}{" "}
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4"
          >
            {"Back to log in"}
          </Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
