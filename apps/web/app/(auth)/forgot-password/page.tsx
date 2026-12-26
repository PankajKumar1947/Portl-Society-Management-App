import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../_components/auth-shell";
import { ForgotPasswordForm } from "../_components/forgot-password-form";
import { illustrations } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Forgot password · portl",
  description: "Request a reset code for your Portl society account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      primaryImage={illustrations.gateCheck}
      secondaryImages={[illustrations.residentHome, illustrations.noticesAndPolls]}
      title="Forgot password?"
      subtitle="Enter your registered email address and we'll send you a code to reset your password."
      backHref="/login"
      footer={
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span>Remember your password?</span>
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Back to log in
          </Link>
        </div>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
